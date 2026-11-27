import {isPlatformBrowser} from '@angular/common';
import {Injectable, PLATFORM_ID, inject, signal} from '@angular/core';
import {
  ErgonomicEvaluation,
  RiskFactorsValue,
  RiskLevel,
} from '../models/ergonomics.model';

const STORAGE_KEY = 'ergo_workstation_evaluations_v1';

@Injectable({
  providedIn: 'root',
})
export class EvaluationStorage {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly savedEvaluations = signal<ErgonomicEvaluation[]>(this.loadFromStorage());

  getTodayIsoDate(): string {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  saveEvaluation(evaluation: ErgonomicEvaluation): ErgonomicEvaluation {
    const nowIso = new Date().toISOString();
    const record: ErgonomicEvaluation = {
      ...evaluation,
      id: evaluation.id || this.generateId(),
      savedAt: nowIso,
    };

    const current = this.savedEvaluations();
    const existingIdx = current.findIndex((item) => item.id === record.id);
    const updated =
      existingIdx >= 0
        ? current.map((item, idx) => (idx === existingIdx ? record : item))
        : [record, ...current];

    this.savedEvaluations.set(updated);
    this.persistToStorage(updated);
    return record;
  }

  deleteEvaluation(id: string): void {
    const updated = this.savedEvaluations().filter((item) => item.id !== id);
    this.savedEvaluations.set(updated);
    this.persistToStorage(updated);
  }

  suggestRiskLevel(
    totalScore: number,
    riskFactors: RiskFactorsValue,
    loadWeightKg: number | null,
  ): RiskLevel {
    const activeFactorCount = Object.values(riskFactors).filter(Boolean).length;
    const heavyLoadBonus = loadWeightKg !== null && loadWeightKg >= 15 ? 2 : loadWeightKg !== null && loadWeightKg >= 5 ? 1 : 0;
    const composite = totalScore + activeFactorCount + heavyLoadBonus;

    if (composite >= 14) return 'Muy alto';
    if (composite >= 10) return 'Alto';
    if (composite >= 6) return 'Medio';
    return 'Bajo';
  }

  private loadFromStorage(): ErgonomicEvaluation[] {
    if (!this.isBrowser) return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ErgonomicEvaluation[]) : [];
    } catch {
      return [];
    }
  }

  private persistToStorage(list: ErgonomicEvaluation[]): void {
    if (!this.isBrowser) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors silently
    }
  }

  private generateId(): string {
    if (this.isBrowser && typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `eval-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }
}
