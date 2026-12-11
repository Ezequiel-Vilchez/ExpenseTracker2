import { usePWAInstall } from "../hooks/usePWAInstall";

export default function InstallBanner() {
  const { isInstallable, installPWA } = usePWAInstall();

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isStandalone = window.navigator.standalone === true;

  if (isIOS && !isStandalone) {
    return (
      <aside
        className="install-banner"
        aria-label="Instrucciones de instalación en iOS"
      >
        <p>
          📲 Para instalar <strong>ExpenseTracker</strong> en tu iPhone o iPad:
        </p>
        <ol>
          <li>
            Tocá el botón <strong>Compartir</strong> en la barra del navegador.
          </li>
          <li>
            Seleccioná <strong>"Agregar a la pantalla de inicio"</strong>.
          </li>
        </ol>
      </aside>
    );
  }

  if (!isInstallable) return null;

  return (
    <aside className="install-banner" aria-label="Instalar aplicación">
      <p>
        📲 Instalá <strong>ExpenseTracker</strong> en tu teléfono para acceder
        más rápido y usarlo sin conexión.
      </p>
      <button type="button" onClick={installPWA} className="btn-install">
        Instalar App
      </button>
    </aside>
  );
}
