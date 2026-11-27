import {DOCUMENT, isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {
  BODY_SEGMENTS,
  BodySegmentKey,
  DISCOMFORT_OPTIONS,
  DiscomfortIntensity,
  ErgonomicEvaluation,
  EvaluationMethod,
  POSTURE_CATALOG,
  PostureReference,
  PostureSvgKey,
  RISK_FACTOR_OPTIONS,
  RiskLevel,
  SegmentEvaluationValue,
  ShiftType,
} from './models/ergonomics.model';
import {PostureGallery, ZoneFilter} from './components/posture-gallery/posture-gallery';
import {SignaturePad} from './components/signature-pad/signature-pad';
import {EvaluationStorage} from './services/evaluation-storage';

interface NotificationState {
  message: string;
  tone: 'success' | 'info' | 'warning';
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, MatIconModule, PostureGallery, SignaturePad],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly storage = inject(EvaluationStorage);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  protected readonly bodySegments = BODY_SEGMENTS;
  protected readonly riskFactorOptions = RISK_FACTOR_OPTIONS;
  protected readonly discomfortOptions = DISCOMFORT_OPTIONS;
  protected readonly intensityOptions: DiscomfortIntensity[] = ['Leve', 'Moderada', 'Severa'];
  protected readonly riskLevelOptions: RiskLevel[] = ['Bajo', 'Medio', 'Alto', 'Muy alto'];
  protected readonly shiftOptions: ShiftType[] = ['Matutino', 'Vespertino', 'Nocturno'];
  protected readonly methodOptions: EvaluationMethod[] = ['RULA', 'REBA'];

  protected readonly activeGalleryZone = signal<ZoneFilter>('all');
  protected readonly isHistoryOpen = signal(false);
  protected readonly notification = signal<NotificationState | null>(null);
  protected readonly currentEvaluationId = signal<string>('');
  protected readonly signatureDrawing = signal<string | null>(null);
  protected readonly signatureText = signal<string>('');

  protected readonly savedEvaluations = this.storage.savedEvaluations;

  // Reactive Form matching all sections of the industrial sketch
  protected readonly form = new FormGroup({
    workstation: new FormControl('', {nonNullable: true}),
    evaluator: new FormControl('', {nonNullable: true}),
    date: new FormControl(this.storage.getTodayIsoDate(), {nonNullable: true}),
    shift: new FormControl<ShiftType>('Matutino', {nonNullable: true}),
    method: new FormControl<EvaluationMethod>('RULA', {nonNullable: true}),

    segments: new FormGroup({
      cuello: new FormGroup({
        postureId: new FormControl<PostureSvgKey | ''>('cuello_recto', {nonNullable: true}),
        points: new FormControl<number>(1, {nonNullable: true}),
      }),
      tronco: new FormGroup({
        postureId: new FormControl<PostureSvgKey | ''>('tronco_recto', {nonNullable: true}),
        points: new FormControl<number>(1, {nonNullable: true}),
      }),
      brazos: new FormGroup({
        postureId: new FormControl<PostureSvgKey | ''>('brazos_abajo', {nonNullable: true}),
        points: new FormControl<number>(1, {nonNullable: true}),
      }),
      munecas: new FormGroup({
        postureId: new FormControl<PostureSvgKey | ''>('muneca_recta', {nonNullable: true}),
        points: new FormControl<number>(1, {nonNullable: true}),
      }),
      piernas: new FormGroup({
        postureId: new FormControl<PostureSvgKey | ''>('piernas_de_pie', {nonNullable: true}),
        points: new FormControl<number>(1, {nonNullable: true}),
      }),
    }),

    riskFactors: new FormGroup({
      movimientosRepetitivos: new FormControl(false, {nonNullable: true}),
      posturaEstaticaProlongada: new FormControl(false, {nonNullable: true}),
      levantamientoCarga: new FormControl(false, {nonNullable: true}),
      vibracion: new FormControl(false, {nonNullable: true}),
      iluminacionDeficiente: new FormControl(false, {nonNullable: true}),
    }),

    loadWeightKg: new FormControl<number | null>(null),
    frequencyPerHour: new FormControl<number | null>(null),

    discomforts: new FormGroup({
      cuello: new FormControl(false, {nonNullable: true}),
      hombros: new FormControl(false, {nonNullable: true}),
      espalda_baja: new FormControl(false, {nonNullable: true}),
      munecas: new FormControl(false, {nonNullable: true}),
      rodillas: new FormControl(false, {nonNullable: true}),
    }),

    discomfortIntensity: new FormControl<DiscomfortIntensity>('Leve', {nonNullable: true}),
    riskLevel: new FormControl<RiskLevel>('Bajo', {nonNullable: true}),
    observations: new FormControl('', {nonNullable: true}),
  });

  // Reactive signal mirrors for instant computed derivation in Zoneless OnPush
  private readonly formTick = signal(0);
  private notificationTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly currentMethod = computed<EvaluationMethod>(() => {
    this.formTick();
    return this.form.controls.method.value;
  });

  protected readonly selectedSegmentsSnapshot = computed<
    Record<BodySegmentKey, SegmentEvaluationValue>
  >(() => {
    this.formTick();
    const segGroup = this.form.controls.segments;
    return {
      cuello: segGroup.controls.cuello.getRawValue(),
      tronco: segGroup.controls.tronco.getRawValue(),
      brazos: segGroup.controls.brazos.getRawValue(),
      munecas: segGroup.controls.munecas.getRawValue(),
      piernas: segGroup.controls.piernas.getRawValue(),
    };
  });

  protected readonly totalScore = computed<number>(() => {
    const segs = this.selectedSegmentsSnapshot();
    return (
      this.toSafeNumber(segs.cuello.points) +
      this.toSafeNumber(segs.tronco.points) +
      this.toSafeNumber(segs.brazos.points) +
      this.toSafeNumber(segs.munecas.points) +
      this.toSafeNumber(segs.piernas.points)
    );
  });

  protected readonly suggestedRiskLevel = computed<RiskLevel>(() => {
    this.formTick();
    return this.storage.suggestRiskLevel(
      this.totalScore(),
      this.form.controls.riskFactors.getRawValue(),
      this.form.controls.loadWeightKg.value,
    );
  });

  protected readonly selectedRiskLevel = computed<RiskLevel>(() => {
    this.formTick();
    return this.form.controls.riskLevel.value;
  });

  constructor() {
    this.form.valueChanges.subscribe(() => {
      this.formTick.update((n) => n + 1);
    });
  }

  protected getPosturesForSegment(segment: BodySegmentKey): PostureReference[] {
    return POSTURE_CATALOG.filter((p) => p.segment === segment);
  }

  protected onMethodChanged(): void {
    const method = this.form.controls.method.value;
    const segmentsGroup = this.form.controls.segments;

    for (const seg of BODY_SEGMENTS) {
      const ctrl = segmentsGroup.controls[seg.key];
      const postureId = ctrl.controls.postureId.value;
      if (postureId) {
        const ref = POSTURE_CATALOG.find((p) => p.id === postureId);
        if (ref) {
          const pts = method === 'RULA' ? ref.rulaPoints : ref.rebaPoints;
          ctrl.controls.points.setValue(pts, {emitEvent: false});
        }
      }
    }
    this.formTick.update((n) => n + 1);
  }

  protected onTablePostureChanged(segment: BodySegmentKey): void {
    const ctrl = this.form.controls.segments.controls[segment];
    const postureId = ctrl.controls.postureId.value;
    if (!postureId) {
      ctrl.controls.points.setValue(0);
      return;
    }
    const ref = POSTURE_CATALOG.find((p) => p.id === postureId);
    if (ref) {
      const pts =
        this.form.controls.method.value === 'RULA' ? ref.rulaPoints : ref.rebaPoints;
      ctrl.controls.points.setValue(pts);
    }
  }

  protected onGalleryPostureSelected(posture: PostureReference): void {
    const ctrl = this.form.controls.segments.controls[posture.segment];
    const pts =
      this.form.controls.method.value === 'RULA'
        ? posture.rulaPoints
        : posture.rebaPoints;
    ctrl.setValue({
      postureId: posture.id,
      points: pts,
    });
    const segLabel =
      BODY_SEGMENTS.find((s) => s.key === posture.segment)?.label ?? posture.segment;
    this.showNotification(
      `Postura "${posture.name}" asignada a ${segLabel} (${pts} pts).`,
      'info',
    );
  }

  protected focusPostureReference(segment: BodySegmentKey): void {
    this.activeGalleryZone.set(segment);
    if (isPlatformBrowser(this.platformId)) {
      const target = this.document.getElementById('referencias-posturas');
      target?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  protected applySuggestedRisk(): void {
    this.form.controls.riskLevel.setValue(this.suggestedRiskLevel());
    this.showNotification(
      `Nivel de riesgo actualizado a "${this.suggestedRiskLevel()}".`,
      'info',
    );
  }

  protected startNewEvaluation(): void {
    this.currentEvaluationId.set('');
    this.form.reset({
      workstation: '',
      evaluator: '',
      date: this.storage.getTodayIsoDate(),
      shift: 'Matutino',
      method: 'RULA',
      segments: {
        cuello: {postureId: 'cuello_recto', points: 1},
        tronco: {postureId: 'tronco_recto', points: 1},
        brazos: {postureId: 'brazos_abajo', points: 1},
        munecas: {postureId: 'muneca_recta', points: 1},
        piernas: {postureId: 'piernas_de_pie', points: 1},
      },
      riskFactors: {
        movimientosRepetitivos: false,
        posturaEstaticaProlongada: false,
        levantamientoCarga: false,
        vibracion: false,
        iluminacionDeficiente: false,
      },
      loadWeightKg: null,
      frequencyPerHour: null,
      discomforts: {
        cuello: false,
        hombros: false,
        espalda_baja: false,
        munecas: false,
        rodillas: false,
      },
      discomfortIntensity: 'Leve',
      riskLevel: 'Bajo',
      observations: '',
    });
    this.signatureText.set('');
    this.signatureDrawing.set(null);
    this.activeGalleryZone.set('all');
    this.formTick.update((n) => n + 1);
    this.showNotification('Formulario reiniciado para una nueva evaluación.', 'info');
  }

  protected cancelCurrentEdits(): void {
    const existingId = this.currentEvaluationId();
    if (existingId) {
      const found = this.savedEvaluations().find((e) => e.id === existingId);
      if (found) {
        this.loadEvaluation(found);
        this.showNotification('Cambios descartados; se restauró la última versión guardada.', 'info');
        return;
      }
    }
    this.startNewEvaluation();
    this.showNotification('Edición cancelada y formulario restablecido.', 'info');
  }

  protected saveEvaluation(): void {
    const raw = this.form.getRawValue();
    if (!raw.workstation.trim()) {
      this.showNotification(
        'Ingrese el nombre del Puesto / Estación antes de guardar la evaluación.',
        'warning',
      );
      return;
    }

    const payload: ErgonomicEvaluation = {
      id: this.currentEvaluationId(),
      savedAt: '',
      workstation: raw.workstation.trim(),
      evaluator: raw.evaluator.trim() || 'Sin especificar',
      date: raw.date || this.storage.getTodayIsoDate(),
      shift: raw.shift,
      method: raw.method,
      segments: {
        cuello: {
          postureId: raw.segments.cuello.postureId,
          points: this.toSafeNumber(raw.segments.cuello.points),
        },
        tronco: {
          postureId: raw.segments.tronco.postureId,
          points: this.toSafeNumber(raw.segments.tronco.points),
        },
        brazos: {
          postureId: raw.segments.brazos.postureId,
          points: this.toSafeNumber(raw.segments.brazos.points),
        },
        munecas: {
          postureId: raw.segments.munecas.postureId,
          points: this.toSafeNumber(raw.segments.munecas.points),
        },
        piernas: {
          postureId: raw.segments.piernas.postureId,
          points: this.toSafeNumber(raw.segments.piernas.points),
        },
      },
      totalScore: this.totalScore(),
      riskFactors: raw.riskFactors,
      loadWeightKg: raw.loadWeightKg,
      frequencyPerHour: raw.frequencyPerHour,
      discomforts: raw.discomforts,
      discomfortIntensity: raw.discomfortIntensity,
      riskLevel: raw.riskLevel,
      observations: raw.observations.trim(),
      evaluatorSignature: this.signatureText().trim(),
      signatureDrawingDataUrl: this.signatureDrawing(),
    };

    const saved = this.storage.saveEvaluation(payload);
    this.currentEvaluationId.set(saved.id);
    this.showNotification(
      `Evaluación de "${saved.workstation}" guardada correctamente.`,
      'success',
    );
  }

  protected loadEvaluation(record: ErgonomicEvaluation): void {
    this.currentEvaluationId.set(record.id);
    this.form.setValue({
      workstation: record.workstation,
      evaluator: record.evaluator,
      date: record.date,
      shift: record.shift,
      method: record.method,
      segments: record.segments,
      riskFactors: record.riskFactors,
      loadWeightKg: record.loadWeightKg,
      frequencyPerHour: record.frequencyPerHour,
      discomforts: record.discomforts,
      discomfortIntensity: record.discomfortIntensity,
      riskLevel: record.riskLevel,
      observations: record.observations,
    });
    this.signatureText.set(record.evaluatorSignature);
    this.signatureDrawing.set(record.signatureDrawingDataUrl);
    this.formTick.update((n) => n + 1);
    this.isHistoryOpen.set(false);
    this.showNotification(`Evaluación "${record.workstation}" cargada en el formulario.`, 'info');
  }

  protected deleteSavedEvaluation(id: string): void {
    this.storage.deleteEvaluation(id);
    if (this.currentEvaluationId() === id) {
      this.currentEvaluationId.set('');
    }
    this.showNotification('Registro eliminado del historial.', 'info');
  }

  protected printReport(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.print();
    }
  }

  protected getRiskBadgeClasses(level: RiskLevel): string {
    switch (level) {
      case 'Bajo':
        return 'text-emerald-800 bg-emerald-50 border-emerald-200';
      case 'Medio':
        return 'text-amber-800 bg-amber-50 border-amber-200';
      case 'Alto':
        return 'text-orange-800 bg-orange-50 border-orange-200';
      case 'Muy alto':
        return 'text-red-800 bg-red-50 border-red-200';
    }
  }

  protected getRiskIcon(level: RiskLevel): string {
    switch (level) {
      case 'Bajo':
        return 'verified_user';
      case 'Medio':
        return 'info';
      case 'Alto':
        return 'warning_amber';
      case 'Muy alto':
        return 'report';
    }
  }

  private toSafeNumber(val: unknown): number {
    const num = Number(val);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }

  private showNotification(message: string, tone: NotificationState['tone']): void {
    this.notification.set({message, tone});
    if (this.notificationTimer) {
      clearTimeout(this.notificationTimer);
    }
    this.notificationTimer = setTimeout(() => {
      this.notification.set(null);
    }, 4200);
  }
}
