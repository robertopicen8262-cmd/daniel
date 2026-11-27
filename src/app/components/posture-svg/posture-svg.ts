import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {PostureSvgKey} from '../../models/ergonomics.model';

@Component({
  selector: 'app-posture-svg',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 160 160"
      class="w-full h-full select-none"
      role="img"
      [attr.aria-label]="ariaLabel()"
    >
      <defs>
        <pattern
          id="ergoGrid"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="#E2E8F0"
            stroke-width="0.6"
          />
        </pattern>
        <marker
          id="arrowBlue"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0284C7" />
        </marker>
      </defs>

      <!-- Subtle technical blueprint grid -->
      <rect width="160" height="160" fill="url(#ergoGrid)" opacity="0.65" />

      @switch (svgKey()) {
        <!-- ===================== A) CUELLO ===================== -->
        @case ('cuello_recto') {
          <!-- Side profile upper torso & neutral cervical spine -->
          <line x1="78" y1="18" x2="78" y2="145" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- Torso & shoulder -->
          <path d="M 55 145 L 58 95 C 59 84 68 80 78 80 C 89 80 98 85 100 95 L 103 145 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Highlighted Neck (straight) -->
          <rect x="70" y="58" width="16" height="24" rx="5" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
          <!-- Head profile facing right -->
          <path d="M 62 42 C 62 27 75 21 87 24 C 95 26 100 34 100 42 L 103 46 L 99 49 L 98 57 C 96 62 89 63 82 62 L 70 62 C 64 58 62 50 62 42 Z" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
          <!-- Ear / eye hint -->
          <circle cx="92" cy="40" r="1.8" fill="#0B1F3A" />
          <path d="M 76 42 C 74 42 73 45 75 48" fill="none" stroke="#64748B" stroke-width="1.5" stroke-linecap="round" />
          <!-- Cervical joint & 0° badge -->
          <circle cx="78" cy="79" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="114" y="34" font-size="10" font-weight="600" fill="#0284C7" font-family="monospace">0°</text>
        }

        @case ('cuello_inclinado_adelante') {
          <line x1="72" y1="18" x2="72" y2="145" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- Torso -->
          <path d="M 48 145 L 52 96 C 54 85 63 81 74 81 C 85 81 94 86 96 96 L 99 145 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Tilted neck -->
          <g transform="rotate(30 74 80)">
            <rect x="66" y="55" width="16" height="26" rx="5" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
            <path d="M 58 39 C 58 24 71 18 83 21 C 91 23 96 31 96 39 L 99 43 L 95 46 L 94 54 C 92 59 85 60 78 59 L 66 59 C 60 55 58 47 58 39 Z" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
            <circle cx="88" cy="37" r="1.8" fill="#0B1F3A" />
          </g>
          <circle cx="74" cy="80" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <!-- Angle arc -->
          <path d="M 72 34 A 46 46 0 0 1 102 44" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="108" y="38" font-size="10" font-weight="600" fill="#0284C7" font-family="monospace">&gt;20°</text>
        }

        @case ('cuello_girado') {
          <!-- Front view shoulders + rotated head -->
          <line x1="80" y1="20" x2="80" y2="145" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- Broad shoulders frontal -->
          <path d="M 32 145 L 36 105 C 38 92 52 86 80 86 C 108 86 122 92 124 105 L 128 145 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Highlighted Neck -->
          <rect x="70" y="64" width="20" height="24" rx="6" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
          <!-- Head turned right (3/4 profile) -->
          <path d="M 61 44 C 61 28 73 22 86 23 C 96 24 103 33 103 43 L 106 47 L 101 51 L 99 59 C 96 65 88 67 79 66 C 68 65 61 56 61 44 Z" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
          <circle cx="94" cy="40" r="1.8" fill="#0B1F3A" />
          <path d="M 69 43 C 66 43 66 49 69 50" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" />
          <!-- Rotation curved arrow around chin/neck -->
          <path d="M 52 72 C 62 79 98 79 112 69" fill="none" stroke="#0284C7" stroke-width="2.2" marker-end="url(#arrowBlue)" />
          <circle cx="80" cy="86" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="110" y="56" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">ROT</text>
        }

        @case ('cuello_inclinado_lateral') {
          <!-- Front view shoulders + lateral neck tilt -->
          <line x1="80" y1="18" x2="80" y2="145" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <path d="M 32 145 L 36 105 C 38 92 52 86 80 86 C 108 86 122 92 124 105 L 128 145 Z" fill="#E2E8F0" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <g transform="rotate(24 80 84)">
            <rect x="71" y="61" width="18" height="25" rx="6" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
            <ellipse cx="80" cy="43" rx="18" ry="21" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" />
            <circle cx="74" cy="40" r="1.8" fill="#0B1F3A" />
            <circle cx="86" cy="40" r="1.8" fill="#0B1F3A" />
            <path d="M 75 51 Q 80 54 85 51" fill="none" stroke="#64748B" stroke-width="1.5" stroke-linecap="round" />
          </g>
          <circle cx="80" cy="85" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 80 28 A 46 46 0 0 1 104 35" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="112" y="34" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">LAT</text>
        }

        <!-- ===================== B) TRONCO ===================== -->
        @case ('tronco_recto') {
          <line x1="80" y1="18" x2="80" y2="148" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- Ground -->
          <line x1="40" y1="145" x2="120" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Legs (neutral side view) -->
          <path d="M 73 95 L 71 144 M 85 95 L 87 144" stroke="#334155" stroke-width="9" stroke-linecap="round" />
          <!-- Highlighted upright torso -->
          <rect x="69" y="47" width="22" height="48" rx="8" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
          <!-- Head -->
          <circle cx="80" cy="32" r="11" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" />
          <!-- Arm neutral -->
          <path d="M 80 54 L 82 90" stroke="#475569" stroke-width="7" stroke-linecap="round" />
          <circle cx="80" cy="93" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="106" y="38" font-size="10" font-weight="600" fill="#0284C7" font-family="monospace">0°</text>
        }

        @case ('tronco_inclinado_adelante') {
          <line x1="72" y1="22" x2="72" y2="148" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="32" y1="145" x2="128" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Legs -->
          <path d="M 65 95 L 62 144 M 76 95 L 78 144" stroke="#334155" stroke-width="9" stroke-linecap="round" />
          <!-- Torso leaned forward 42° -->
          <g transform="rotate(42 72 93)">
            <rect x="61" y="45" width="22" height="48" rx="8" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
            <circle cx="72" cy="30" r="11" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" />
            <path d="M 73 53 L 85 88" stroke="#475569" stroke-width="7" stroke-linecap="round" />
          </g>
          <circle cx="72" cy="93" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 72 44 A 48 48 0 0 1 108 58" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="108" y="44" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">20-60°</text>
        }

        @case ('tronco_inclinado_atras') {
          <line x1="84" y1="22" x2="84" y2="148" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="36" y1="145" x2="124" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Legs -->
          <path d="M 78 95 L 77 144 M 89 95 L 91 144" stroke="#334155" stroke-width="9" stroke-linecap="round" />
          <!-- Torso leaned back -20° -->
          <g transform="rotate(-22 84 93)">
            <rect x="73" y="45" width="22" height="48" rx="8" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
            <circle cx="84" cy="30" r="11" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" />
            <path d="M 85 53 L 88 89" stroke="#475569" stroke-width="7" stroke-linecap="round" />
          </g>
          <circle cx="84" cy="93" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 84 44 A 48 48 0 0 0 58 50" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="34" y="42" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">EXT</text>
        }

        @case ('tronco_girado') {
          <!-- Front/3-quarter view showing pelvic line vs rotated shoulder line -->
          <line x1="80" y1="18" x2="80" y2="148" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="38" y1="145" x2="122" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Pelvis & Legs facing forward -->
          <path d="M 68 95 L 68 144 M 92 95 L 92 144" stroke="#334155" stroke-width="9" stroke-linecap="round" />
          <rect x="61" y="85" width="38" height="14" rx="5" fill="#94A3B8" stroke="#1E293B" stroke-width="1.8" />
          <!-- Highlighted twisted torso -->
          <path d="M 63 87 L 54 51 C 53 47 58 44 65 44 L 98 49 C 103 50 105 55 103 60 L 96 87 Z" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
          <!-- Arms twisted -->
          <path d="M 55 51 L 44 82 M 102 54 L 116 78" stroke="#475569" stroke-width="6.5" stroke-linecap="round" />
          <circle cx="82" cy="31" r="11" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" />
          <!-- Rotation arrow at waist -->
          <path d="M 46 69 C 60 80 100 80 116 68" fill="none" stroke="#38BDF8" stroke-width="2.4" marker-end="url(#arrowBlue)" />
          <circle cx="80" cy="87" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="112" y="42" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">TORSIÓN</text>
        }

        @case ('tronco_inclinado_lateral') {
          <line x1="80" y1="18" x2="80" y2="148" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="38" y1="145" x2="122" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Legs facing front -->
          <path d="M 69 96 L 69 144 M 91 96 L 91 144" stroke="#334155" stroke-width="9" stroke-linecap="round" />
          <!-- Lateral bend torso -->
          <g transform="rotate(24 80 94)">
            <rect x="64" y="47" width="32" height="48" rx="9" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" />
            <path d="M 64 54 L 56 88 M 96 54 L 106 86" stroke="#475569" stroke-width="6.5" stroke-linecap="round" />
            <circle cx="80" cy="32" r="11" fill="#F8FAFC" stroke="#0B1F3A" stroke-width="2" />
          </g>
          <circle cx="80" cy="94" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 80 34 A 55 55 0 0 1 112 45" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="114" y="34" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">LAT</text>
        }

        <!-- ===================== C) BRAZOS ===================== -->
        @case ('brazos_abajo') {
          <line x1="74" y1="54" x2="74" y2="132" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <!-- Torso & head (side) -->
          <rect x="62" y="48" width="22" height="52" rx="8" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <circle cx="74" cy="31" r="11" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <path d="M 68 100 L 68 144 M 79 100 L 79 144" stroke="#475569" stroke-width="8" stroke-linecap="round" />
          <!-- Highlighted Arm hanging down 0-15° -->
          <path d="M 74 56 L 76 84 L 82 108" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="74" cy="56" r="4" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="98" y="64" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">0-20°</text>
        }

        @case ('brazos_elevados') {
          <line x1="66" y1="56" x2="66" y2="120" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <rect x="54" y="48" width="22" height="52" rx="8" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <circle cx="66" cy="31" r="11" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <path d="M 60 100 L 60 144 M 71 100 L 71 144" stroke="#475569" stroke-width="8" stroke-linecap="round" />
          <!-- Arm elevated ~38° -->
          <path d="M 66 56 L 88 80 L 112 75" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="66" cy="56" r="4" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 66 90 A 34 34 0 0 0 90 82" fill="none" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arrowBlue)" />
          <text x="95" y="100" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">20-45°</text>
        }

        @case ('brazos_extendidos_adelante') {
          <line x1="56" y1="56" x2="56" y2="115" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <rect x="44" y="48" width="22" height="52" rx="8" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <circle cx="56" cy="31" r="11" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <path d="M 50 100 L 50 144 M 61 100 L 61 144" stroke="#475569" stroke-width="8" stroke-linecap="round" />
          <!-- Arm extended forward ~75-90° -->
          <path d="M 56 56 L 95 58 L 126 56" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="56" cy="56" r="4" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 56 88 A 32 32 0 0 0 88 58" fill="none" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arrowBlue)" />
          <text x="86" y="92" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">45-90°</text>
        }

        @case ('brazos_separados') {
          <!-- Front view showing abducted arms separated laterally -->
          <line x1="80" y1="20" x2="80" y2="146" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <rect x="64" y="48" width="32" height="50" rx="8" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <circle cx="80" cy="31" r="11" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <path d="M 71 98 L 71 144 M 89 98 L 89 144" stroke="#475569" stroke-width="8" stroke-linecap="round" />
          <!-- Abducted arms -->
          <path d="M 64 55 L 36 74 L 28 96" fill="none" stroke="#0284C7" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 96 55 L 124 74 L 132 96" fill="none" stroke="#0284C7" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="64" cy="55" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <circle cx="96" cy="55" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 54 88 A 28 28 0 0 1 40 72" fill="none" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arrowBlue)" />
          <path d="M 106 88 A 28 28 0 0 0 120 72" fill="none" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arrowBlue)" />
          <text x="108" y="34" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">ABDUC.</text>
        }

        @case ('brazos_sobre_hombros') {
          <line x1="62" y1="22" x2="62" y2="120" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3" />
          <rect x="50" y="54" width="22" height="50" rx="8" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <circle cx="62" cy="37" r="11" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <path d="M 56 104 L 56 146 M 67 104 L 67 146" stroke="#475569" stroke-width="8" stroke-linecap="round" />
          <!-- Arm overhead > 90° -->
          <path d="M 62 62 L 88 32 L 106 20" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="62" cy="62" r="4" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 62 94 A 32 32 0 0 0 85 38" fill="none" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arrowBlue)" />
          <text x="96" y="70" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">&gt;90°</text>
        }

        <!-- ===================== D) MUÑECAS ===================== -->
        @case ('muneca_recta') {
          <!-- Side profile forearm + straight wrist + hand -->
          <line x1="20" y1="84" x2="142" y2="84" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3" />
          <!-- Forearm -->
          <path d="M 18 73 L 82 76 L 82 92 L 18 96 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Highlighted neutral wrist & hand -->
          <path d="M 82 76 L 116 74 L 136 78 C 140 79 140 86 135 87 L 118 89 L 134 91 C 138 92 137 97 132 97 L 104 95 L 82 92 Z" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
          <circle cx="84" cy="84" r="4.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="96" y="54" font-size="10" font-weight="600" fill="#0284C7" font-family="monospace">0° NEUTRA</text>
        }

        @case ('muneca_flexionada') {
          <line x1="20" y1="74" x2="142" y2="74" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3" />
          <!-- Forearm -->
          <path d="M 18 63 L 82 66 L 82 82 L 18 86 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Flexed hand downward >15° -->
          <g transform="rotate(38 83 74)">
            <path d="M 82 66 L 116 65 L 136 69 C 140 70 140 77 135 78 L 116 80 L 100 84 L 82 82 Z" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
          </g>
          <circle cx="83" cy="74" r="4.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 122 74 A 38 38 0 0 1 114 96" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="96" y="52" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">&gt;15° FLEX</text>
        }

        @case ('muneca_extendida') {
          <line x1="20" y1="94" x2="142" y2="94" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3" />
          <!-- Forearm -->
          <path d="M 18 83 L 82 86 L 82 102 L 18 106 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Extended hand upward >15° -->
          <g transform="rotate(-38 83 94)">
            <path d="M 82 86 L 116 85 L 136 89 C 140 90 140 97 135 98 L 116 100 L 100 104 L 82 102 Z" fill="#0284C7" stroke="#0B1F3A" stroke-width="2" stroke-linejoin="round" />
          </g>
          <circle cx="83" cy="94" r="4.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 122 94 A 38 38 0 0 0 114 70" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="94" y="128" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">&gt;15° EXT</text>
        }

        @case ('muneca_desviada_lateral') {
          <!-- Top-down dorsal hand view showing radial/ulnar lateral deviation -->
          <line x1="80" y1="14" x2="80" y2="148" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3" />
          <!-- Forearm from bottom -->
          <path d="M 66 146 L 69 96 L 91 96 L 94 146 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <!-- Hand deviated laterally ~28° to the right -->
          <g transform="rotate(28 80 96)">
            <path d="M 68 96 L 63 68 L 56 54 C 55 51 59 49 62 52 L 68 62 L 69 36 C 69 32 74 32 74 36 L 76 56 L 78 31 C 78 27 83 27 83 31 L 84 56 L 87 34 C 87 30 92 31 92 35 L 91 60 L 95 44 C 96 41 100 42 99 46 L 94 74 L 91 96 Z" fill="#0284C7" stroke="#0B1F3A" stroke-width="1.8" stroke-linejoin="round" />
          </g>
          <circle cx="80" cy="96" r="4.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <path d="M 80 42 A 54 54 0 0 1 106 49" fill="none" stroke="#0284C7" stroke-width="2" marker-end="url(#arrowBlue)" />
          <text x="108" y="34" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">DESV.</text>
        }

        <!-- ===================== E) PIERNAS ===================== -->
        @case ('piernas_de_pie') {
          <line x1="28" y1="145" x2="132" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Upper body -->
          <circle cx="80" cy="24" r="9.5" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <rect x="68" y="37" width="24" height="42" rx="7" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <path d="M 66 43 L 60 76 M 94 43 L 100 76" stroke="#64748B" stroke-width="5.5" stroke-linecap="round" />
          <!-- Highlighted balanced legs -->
          <path d="M 73 79 L 72 142 L 66 144 M 87 79 L 88 142 L 94 144" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="72" cy="112" r="3" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.4" />
          <circle cx="88" cy="112" r="3" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.4" />
          <text x="108" y="128" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">ESTABLE</text>
        }

        @case ('piernas_sentada') {
          <line x1="24" y1="145" x2="136" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Ergonomic chair -->
          <path d="M 42 54 L 44 102 L 82 102 M 62 102 L 62 144 M 48 144 L 76 144" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Upper body -->
          <circle cx="62" cy="30" r="9.5" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <rect x="52" y="42" width="20" height="48" rx="7" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <path d="M 62 50 L 74 74 L 94 74" fill="none" stroke="#64748B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Highlighted seated legs 90° -->
          <path d="M 65 92 L 100 94 L 102 141 L 112 143" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="100" cy="94" r="3.5" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.4" />
          <text x="108" y="88" font-size="9.5" font-weight="600" fill="#0284C7" font-family="monospace">90°</text>
        }

        @case ('piernas_cuclillas') {
          <line x1="24" y1="145" x2="136" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Deep squat upper body leaned slightly forward -->
          <circle cx="76" cy="54" r="9.5" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <path d="M 67 66 L 56 102 L 73 106 L 83 70 Z" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" stroke-linejoin="round" />
          <path d="M 74 74 L 96 96 L 114 96" fill="none" stroke="#64748B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Highlighted deeply flexed legs -->
          <path d="M 66 103 L 104 99 L 76 141 L 88 143" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="104" cy="99" r="3.8" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="108" y="80" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">&gt;60°</text>
        }

        @case ('piernas_arrodillada') {
          <line x1="24" y1="145" x2="136" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Upper body -->
          <circle cx="80" cy="40" r="9.5" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <rect x="69" y="53" width="21" height="44" rx="7" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <path d="M 79 60 L 96 80 L 114 80" fill="none" stroke="#64748B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Highlighted kneeling legs -->
          <path d="M 80 97 L 80 140 L 46 142" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="80" cy="140" r="4.2" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="96" y="136" font-size="9" font-weight="600" fill="#0284C7" font-family="monospace">APOYO</text>
        }

        @case ('piernas_una_pierna') {
          <line x1="26" y1="145" x2="134" y2="145" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" />
          <!-- Upper body -->
          <circle cx="76" cy="24" r="9.5" fill="#F8FAFC" stroke="#1E293B" stroke-width="2" />
          <rect x="64" y="37" width="24" height="42" rx="7" fill="#CBD5E1" stroke="#1E293B" stroke-width="2" />
          <path d="M 62 43 L 52 72 M 90 43 L 102 72" stroke="#64748B" stroke-width="5.5" stroke-linecap="round" />
          <!-- Highlighted supporting leg -->
          <path d="M 70 79 L 70 142 L 62 144" fill="none" stroke="#0284C7" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Raised/unloaded second leg -->
          <path d="M 83 79 L 98 102 L 90 124" fill="none" stroke="#0284C7" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
          <circle cx="70" cy="112" r="3.2" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <circle cx="98" cy="102" r="3.2" fill="#38BDF8" stroke="#0B1F3A" stroke-width="1.5" />
          <text x="104" y="128" font-size="8.5" font-weight="600" fill="#0284C7" font-family="monospace">1 APOYO</text>
        }
      }
    </svg>
  `,
})
export class PostureSvg {
  readonly svgKey = input.required<PostureSvgKey>();
  readonly ariaLabel = input<string>('Ilustración de postura ergonómica');
}
