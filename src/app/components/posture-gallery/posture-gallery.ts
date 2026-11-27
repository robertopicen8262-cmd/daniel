import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  BODY_SEGMENTS,
  BodySegmentKey,
  EvaluationMethod,
  POSTURE_CATALOG,
  PostureReference,
  PostureSvgKey,
  SegmentEvaluationValue,
} from '../../models/ergonomics.model';
import {PostureSvg} from '../posture-svg/posture-svg';

export type ZoneFilter = 'all' | BodySegmentKey;

@Component({
  selector: 'app-posture-gallery',
  imports: [MatIconModule, PostureSvg],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="referencias-posturas"
      class="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      <!-- Section Header & Zone Filter Bar -->
      <div
        class="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3"
      >
        <div>
          <div class="flex items-center gap-2">
            <mat-icon class="text-[#0B1F3A] text-[20px]! w-5! h-5!">accessibility_new</mat-icon>
            <h2 class="text-base font-bold tracking-tight text-[#0B1F3A] uppercase">
              Referencias de Posturas Corporales
            </h2>
          </div>
          <p class="text-xs text-slate-600 mt-0.5">
            Compare la postura observada del trabajador y haga clic en un modelo para asignarlo automáticamente a la tabla de evaluación.
          </p>
        </div>

        <!-- Interactive Zone Filter Controls -->
        <div
          class="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          role="tablist"
          aria-label="Filtrar posturas por zona corporal"
        >
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeZone() === 'all'"
            (click)="activeZone.set('all')"
            class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            [class.bg-white]="activeZone() === 'all'"
            [class.text-[#0B1F3A]]="activeZone() === 'all'"
            [class.shadow-xs]="activeZone() === 'all'"
            [class.text-slate-600]="activeZone() !== 'all'"
            [class.hover:text-[#0B1F3A]]="activeZone() !== 'all'"
          >
            Todas (23)
          </button>
          @for (seg of bodySegments; track seg.key) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeZone() === seg.key"
              (click)="activeZone.set(seg.key)"
              class="px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              [class.bg-white]="activeZone() === seg.key"
              [class.text-[#0B1F3A]]="activeZone() === seg.key"
              [class.shadow-xs]="activeZone() === seg.key"
              [class.text-slate-600]="activeZone() !== seg.key"
              [class.hover:text-[#0B1F3A]]="activeZone() !== seg.key"
            >
              {{ seg.zoneCode }}. {{ seg.label }}
            </button>
          }
        </div>
      </div>

      <!-- Main Body: Gallery Grid + Enlarged Model Inspector -->
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <!-- Left 8 cols: Grouped Posture Grids -->
        <div class="lg:col-span-8 p-5 space-y-6 lg:border-r lg:border-slate-200">
          @for (group of visibleGroups(); track group.meta.key) {
            <div>
              <div class="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <h3 class="text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <span class="font-mono-tabular text-xs font-semibold text-[#0284C7]">
                    {{ group.meta.zoneCode }})
                  </span>
                  <span>{{ group.meta.zoneTitle }}</span>
                </h3>
                <span class="text-xs text-slate-500 font-mono-tabular">
                  {{ group.postures.length }} modelos
                </span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                @for (posture of group.postures; track posture.id) {
                  @let isSelected = isPostureAssigned(posture);
                  @let isInspected = inspectedPosture().id === posture.id;
                  @let pts = method() === 'RULA' ? posture.rulaPoints : posture.rebaPoints;
                  <div
                    class="group relative flex flex-col rounded-lg border transition-all duration-150 overflow-hidden"
                    [class.border-[#0284C7]]="isSelected"
                    [class.bg-[#F0F7FF]]="isSelected"
                    [class.ring-1]="isSelected"
                    [class.ring-[#0284C7]]="isSelected"
                    [class.border-slate-200]="!isSelected"
                    [class.bg-white]="!isSelected"
                    [class.hover:border-[#0284C7]/60]="!isSelected"
                    [class.hover:bg-slate-50/70]="!isSelected"
                  >
                    <!-- Clickable Card Body to Select & Assign Posture -->
                    <button
                      type="button"
                      (click)="selectAndAssign(posture)"
                      class="flex flex-col text-left p-2.5 flex-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                    >
                      <div
                        class="w-full aspect-square rounded-md bg-white border border-slate-200/80 overflow-hidden mb-2 flex items-center justify-center relative"
                      >
                        <app-posture-svg
                          [svgKey]="posture.svgKey"
                          [ariaLabel]="posture.name"
                        />
                        @if (isSelected) {
                          <span
                            class="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#0284C7] text-white flex items-center justify-center shadow-xs"
                            title="Postura asignada en tabla"
                          >
                            <mat-icon class="text-[14px]! w-3.5! h-3.5!">check</mat-icon>
                          </span>
                        }
                      </div>

                      <div class="text-xs font-semibold text-[#0F1E33] leading-snug line-clamp-2">
                        {{ posture.name }}
                      </div>

                      <div class="mt-auto pt-2 flex items-center justify-between text-[11px] text-slate-500">
                        <span class="font-mono-tabular">{{ posture.angleRange }}</span>
                        <span
                          class="font-mono-tabular font-semibold"
                          [class.text-[#0284C7]]="isSelected"
                          [class.text-slate-700]="!isSelected"
                        >
                          {{ pts }} {{ pts === 1 ? 'pt' : 'pts' }}
                        </span>
                      </div>
                    </button>

                    <!-- Secondary Enlarge Trigger -->
                    <button
                      type="button"
                      (click)="openZoomModal(posture)"
                      class="flex items-center justify-center gap-1 py-1.5 px-2 text-[11px] font-medium border-t transition-colors cursor-pointer"
                      [class.border-[#0284C7]/20]="isSelected"
                      [class.text-[#0369A1]]="isSelected"
                      [class.bg-[#E0F2FE]/50]="isSelected"
                      [class.border-slate-100]="!isSelected"
                      [class.text-slate-600]="!isSelected"
                      [class.hover:bg-slate-100]="!isSelected"
                      [class.ring-inset]="isInspected"
                    >
                      <mat-icon class="text-[14px]! w-3.5! h-3.5!">zoom_in</mat-icon>
                      <span>Vista ampliada</span>
                    </button>
                  </div>
                }
              </div>
            </div>
          }
        </div>

        <!-- Right 4 cols: Live Sticky Enlarged Reference Inspector -->
        <div class="lg:col-span-4 bg-slate-50/60 p-5 border-t lg:border-t-0 border-slate-200">
          @let active = inspectedPosture();
          @let activePts = method() === 'RULA' ? active.rulaPoints : active.rebaPoints;
          @let isActiveAssigned = isPostureAssigned(active);
          <div class="lg:sticky lg:top-4 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                  Vista Ampliada del Modelo
                </div>
                <h3 class="text-base font-bold text-[#0B1F3A] mt-0.5">
                  {{ active.name }}
                </h3>
              </div>
              <button
                type="button"
                (click)="openZoomModal(active)"
                class="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#0B1F3A] hover:border-slate-300 transition-colors cursor-pointer"
                title="Ampliar en pantalla completa"
                aria-label="Ampliar modelo en pantalla completa"
              >
                <mat-icon class="text-[18px]! w-[18px]! h-[18px]!">open_in_full</mat-icon>
              </button>
            </div>

            <!-- Enlarged SVG Viewport -->
            <div
              class="w-full max-w-[280px] mx-auto aspect-square bg-white border border-slate-200 rounded-xl p-3 shadow-xs"
            >
              <app-posture-svg [svgKey]="active.svgKey" [ariaLabel]="active.name" />
            </div>

            <!-- Reference Details -->
            <div class="bg-white border border-slate-200 rounded-lg p-3.5 space-y-3">
              <div class="grid grid-cols-3 gap-2 pb-2.5 border-b border-slate-100 text-xs">
                <div>
                  <span class="block text-[11px] text-slate-500">Segmento</span>
                  <span class="font-semibold text-[#0B1F3A]">
                    {{ getSegmentLabel(active.segment) }}
                  </span>
                </div>
                <div>
                  <span class="block text-[11px] text-slate-500">Rango angular</span>
                  <span class="font-mono-tabular font-semibold text-[#0B1F3A]">
                    {{ active.angleRange }}
                  </span>
                </div>
                <div>
                  <span class="block text-[11px] text-slate-500">Puntaje {{ method() }}</span>
                  <span class="font-mono-tabular font-bold text-[#0284C7]">
                    {{ activePts }} {{ activePts === 1 ? 'punto' : 'puntos' }}
                  </span>
                </div>
              </div>

              <div class="space-y-1.5 text-xs">
                <p class="text-slate-700 leading-relaxed">
                  <strong class="text-[#0B1F3A]">Referencia visual:</strong>
                  {{ active.description }}
                </p>
                <p class="text-slate-600 leading-relaxed">
                  <strong class="text-[#0B1F3A]">Criterio biomecánico:</strong>
                  {{ active.biomechanicalNote }}
                </p>
              </div>
            </div>

            <button
              type="button"
              (click)="selectAndAssign(active)"
              class="w-full py-2.5 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              [class.bg-[#0284C7]]="!isActiveAssigned"
              [class.hover:bg-[#0369A1]]="!isActiveAssigned"
              [class.text-white]="!isActiveAssigned"
              [class.bg-[#0B1F3A]]="isActiveAssigned"
              [class.text-white]="isActiveAssigned"
            >
              <mat-icon class="text-[18px]! w-[18px]! h-[18px]!">
                {{ isActiveAssigned ? 'task_alt' : 'add_task' }}
              </mat-icon>
              <span>
                {{
                  isActiveAssigned
                    ? 'Asignada a ' + getSegmentLabel(active.segment)
                    : 'Asignar a ' + getSegmentLabel(active.segment)
                }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Full Enlarged Lightbox Modal -->
    @if (modalPosture(); as zoomed) {
      <div
        class="fixed inset-0 z-50 bg-[#0B1F3A]/60 backdrop-blur-[2px] flex items-center justify-center p-4 no-print"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-posture-title"
        (keydown.escape)="closeZoomModal()"
      >
        <button
          type="button"
          (click)="closeZoomModal()"
          class="fixed inset-0 w-full h-full bg-transparent cursor-default"
          aria-label="Cerrar vista ampliada"
        ></button>
        <div
          class="relative z-10 bg-white border border-slate-200 rounded-xl max-w-xl w-full overflow-hidden shadow-xl"
        >
          <div class="px-5 py-3.5 bg-[#0B1F3A] text-white flex items-center justify-between">
            <div class="flex items-center gap-2">
              <mat-icon class="text-[#38BDF8] text-[20px]! w-5! h-5!">accessibility_new</mat-icon>
              <h3 id="modal-posture-title" class="text-sm font-bold tracking-tight">
                {{ zoomed.name }}
              </h3>
            </div>
            <button
              type="button"
              (click)="closeZoomModal()"
              class="p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Cerrar vista ampliada"
            >
              <mat-icon class="text-[20px]! w-5! h-5!">close</mat-icon>
            </button>
          </div>

          <div class="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
            <div class="aspect-square w-full bg-slate-50 border border-slate-200 rounded-xl p-3">
              <app-posture-svg [svgKey]="zoomed.svgKey" [ariaLabel]="zoomed.name" />
            </div>

            <div class="space-y-3 text-xs">
              <div class="space-y-1">
                <div class="text-[11px] uppercase tracking-wider text-slate-500">
                  Segmento corporal
                </div>
                <div class="text-sm font-bold text-[#0B1F3A]">
                  {{ getSegmentLabel(zoomed.segment) }} · {{ zoomed.angleRange }}
                </div>
              </div>

              <p class="text-slate-700 leading-relaxed">{{ zoomed.description }}</p>
              <p class="text-slate-600 leading-relaxed">{{ zoomed.biomechanicalNote }}</p>

              <div class="pt-2 border-t border-slate-200 flex items-center justify-between">
                <span class="text-slate-500">Puntuación sugerida ({{ method() }}):</span>
                <span class="font-mono-tabular text-sm font-bold text-[#0284C7]">
                  {{ method() === 'RULA' ? zoomed.rulaPoints : zoomed.rebaPoints }} puntos
                </span>
              </div>

              <div class="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  (click)="selectAndAssign(zoomed); closeZoomModal()"
                  class="flex-1 py-2 px-3 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <mat-icon class="text-[16px]! w-4! h-4!">check</mat-icon>
                  <span>Seleccionar postura</span>
                </button>
                <button
                  type="button"
                  (click)="closeZoomModal()"
                  class="py-2 px-3 border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class PostureGallery {
  readonly method = input.required<EvaluationMethod>();
  readonly selectedSegments = input.required<Record<BodySegmentKey, SegmentEvaluationValue>>();
  readonly activeZone = model<ZoneFilter>('all');

  readonly postureSelected = output<PostureReference>();

  protected readonly bodySegments = BODY_SEGMENTS;
  protected readonly modalPosture = signal<PostureReference | null>(null);
  protected readonly manualInspectedId = signal<PostureSvgKey | null>(null);

  protected readonly visibleGroups = computed(() => {
    const zone = this.activeZone();
    const metas =
      zone === 'all' ? BODY_SEGMENTS : BODY_SEGMENTS.filter((s) => s.key === zone);

    return metas.map((meta) => ({
      meta,
      postures: POSTURE_CATALOG.filter((p) => p.segment === meta.key),
    }));
  });

  protected readonly inspectedPosture = computed<PostureReference>(() => {
    const manualId = this.manualInspectedId();
    if (manualId) {
      const found = POSTURE_CATALOG.find((p) => p.id === manualId);
      if (found) return found;
    }

    const zone = this.activeZone();
    if (zone !== 'all') {
      const assignedId = this.selectedSegments()[zone]?.postureId;
      if (assignedId) {
        const found = POSTURE_CATALOG.find((p) => p.id === assignedId);
        if (found) return found;
      }
      const firstInZone = POSTURE_CATALOG.find((p) => p.segment === zone);
      if (firstInZone) return firstInZone;
    }

    return POSTURE_CATALOG[0];
  });

  protected isPostureAssigned(posture: PostureReference): boolean {
    return this.selectedSegments()[posture.segment]?.postureId === posture.id;
  }

  protected getSegmentLabel(key: BodySegmentKey): string {
    return BODY_SEGMENTS.find((s) => s.key === key)?.label ?? key;
  }

  protected selectAndAssign(posture: PostureReference): void {
    this.manualInspectedId.set(posture.id);
    this.postureSelected.emit(posture);
  }

  protected openZoomModal(posture: PostureReference): void {
    this.manualInspectedId.set(posture.id);
    this.modalPosture.set(posture);
  }

  protected closeZoomModal(): void {
    this.modalPosture.set(null);
  }
}
