import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  model,
  signal,
  viewChild,
} from '@angular/core';
import {ReactiveFormsModule, FormControl} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-signature-pad',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col sm:flex-row sm:items-end gap-3 w-full">
      <div class="flex-1 min-w-[200px]">
        <label
          for="evaluator-signature-input"
          class="block text-xs font-bold uppercase tracking-wide text-[#0B1F3A] mb-1"
        >
          Firma del evaluador
        </label>
        <input
          id="evaluator-signature-input"
          type="text"
          [formControl]="nameControl"
          (input)="onTextInput()"
          placeholder="Nombre completo o rúbrica del evaluador"
          class="w-full bg-transparent border-0 border-b-2 border-slate-300 focus:border-[#0284C7] focus:outline-none py-1.5 text-sm text-[#0F1E33] placeholder:text-slate-400 transition-colors"
        />
      </div>

      <div class="flex items-center gap-2 shrink-0 no-print">
        @if (drawingDataUrl(); as dataUrl) {
          <div class="flex items-center gap-2 border border-slate-200 rounded-lg bg-slate-50 px-2 py-1">
            <img
              [src]="dataUrl"
              alt="Firma manuscrita del evaluador"
              class="h-8 w-24 object-contain"
              referrerpolicy="no-referrer"
            />
            <button
              type="button"
              (click)="clearDrawing()"
              class="text-slate-500 hover:text-red-600 p-1 rounded cursor-pointer"
              title="Eliminar firma manuscrita"
              aria-label="Eliminar firma manuscrita"
            >
              <mat-icon class="text-[16px]! w-4! h-4!">delete_outline</mat-icon>
            </button>
          </div>
        }

        <button
          type="button"
          (click)="openPad()"
          class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <mat-icon class="text-[16px]! w-4! h-4!">draw</mat-icon>
          <span>{{ drawingDataUrl() ? 'Editar trazo' : 'Firmar en pantalla' }}</span>
        </button>
      </div>

      @if (drawingDataUrl(); as printUrl) {
        <img
          [src]="printUrl"
          alt="Firma del evaluador"
          class="hidden print:block h-10 w-32 object-contain border-b border-slate-300"
          referrerpolicy="no-referrer"
        />
      }
    </div>

    @if (isPadOpen()) {
      <div
        class="fixed inset-0 z-50 bg-[#0B1F3A]/55 backdrop-blur-[2px] flex items-center justify-center p-4 no-print"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sig-modal-title"
        (keydown.escape)="closePad()"
      >
        <button
          type="button"
          (click)="closePad()"
          class="fixed inset-0 w-full h-full bg-transparent cursor-default"
          aria-label="Cerrar panel de firma"
        ></button>
        <div
          class="relative z-10 bg-white border border-slate-200 rounded-xl max-w-md w-full overflow-hidden shadow-xl"
        >
          <div class="px-4 py-3 bg-[#0B1F3A] text-white flex items-center justify-between">
            <div class="flex items-center gap-2">
              <mat-icon class="text-[#38BDF8] text-[18px]! w-[18px]! h-[18px]!">draw</mat-icon>
              <h3 id="sig-modal-title" class="text-sm font-semibold">
                Firma Manuscrita del Evaluador
              </h3>
            </div>
            <button
              type="button"
              (click)="closePad()"
              class="p-1 rounded text-slate-300 hover:text-white cursor-pointer"
              aria-label="Cerrar panel de firma"
            >
              <mat-icon class="text-[18px]! w-[18px]! h-[18px]!">close</mat-icon>
            </button>
          </div>

          <div class="p-4 space-y-3">
            <p class="text-xs text-slate-600">
              Trace su firma dentro del recuadro utilizando el ratón o pantalla táctil.
            </p>
            <div class="border border-slate-300 rounded-lg bg-slate-50 overflow-hidden touch-none">
              <canvas
                #sigCanvas
                width="380"
                height="160"
                class="w-full h-40 block cursor-crosshair bg-white"
                (pointerdown)="startStroke($event)"
                (pointermove)="moveStroke($event)"
                (pointerup)="endStroke()"
                (pointerleave)="endStroke()"
              ></canvas>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                (click)="resetCanvas()"
                class="px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#0B1F3A] border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Limpiar trazo
              </button>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  (click)="closePad()"
                  class="px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  (click)="saveDrawing()"
                  class="px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
                >
                  Aplicar firma
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class SignaturePad {
  readonly signatureText = model<string>('');
  readonly drawingDataUrl = model<string | null>(null);

  protected readonly nameControl = new FormControl('', {nonNullable: true});
  protected readonly isPadOpen = signal(false);
  protected readonly canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('sigCanvas');

  private drawing = false;
  private hasStrokes = false;

  constructor() {
    effect(() => {
      const value = this.signatureText();
      if (this.nameControl.value !== value) {
        this.nameControl.setValue(value, {emitEvent: false});
      }
    });
  }

  protected onTextInput(): void {
    this.signatureText.set(this.nameControl.value);
  }

  protected openPad(): void {
    this.hasStrokes = false;
    this.isPadOpen.set(true);
  }

  protected closePad(): void {
    this.isPadOpen.set(false);
  }

  protected clearDrawing(): void {
    this.drawingDataUrl.set(null);
  }

  protected resetCanvas(): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.hasStrokes = false;
  }

  protected startStroke(event: PointerEvent): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    ctx.strokeStyle = '#0B1F3A';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    this.drawing = true;
    this.hasStrokes = true;
  }

  protected moveStroke(event: PointerEvent): void {
    if (!this.drawing) return;
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    ctx.lineTo(x, y);
    ctx.stroke();
  }

  protected endStroke(): void {
    this.drawing = false;
  }

  protected saveDrawing(): void {
    const canvas = this.canvasRef()?.nativeElement;
    if (canvas && this.hasStrokes) {
      this.drawingDataUrl.set(canvas.toDataURL('image/png'));
    }
    this.isPadOpen.set(false);
  }
}
