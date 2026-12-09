
export type HeadingCallback_t = (heading: number) => void;

type DeviceOrientationWithCompass = DeviceOrientationEvent & {
  webkitCompassHeading?: number;
};

type DeviceOrientationStatic = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

export class Compass {
  private _eventName: string | null = null;
  private _callback: HeadingCallback_t | null = null;

  /**
   * Verifica se o navegador suporta a API de orientação do aparelho.
   *
   * Não garante que o dispositivo possua um sensor de orientação.
   */
  public static isSupported(): boolean {
    return typeof window !== "undefined" && "DeviceOrientationEvent" in window;
  }

  /**
   * Solicita permissão para acessar a orientação do aparelho, quando necessária.
   *
   * No iOS, deve ser chamada diretamente após uma interação do usuário,
   * como o clique em um botão.
   *
   * @returns true se a permissão foi concedida ou não é necessária
   */
  public static async requestPermission(): Promise<boolean> {
    if (!Compass.isSupported()) return false;

    const DOE = DeviceOrientationEvent as DeviceOrientationStatic;

    if (typeof DOE.requestPermission !== "function") return true;

    try {
      const result = await DOE.requestPermission();
      return result === "granted";
    } catch {
      return false;
    }
  }

  /**
   * Inicia o monitoramento da orientação do aparelho.
   *
   * Se já houver um monitoramento ativo, ele é encerrado antes de iniciar outro.
   *
   * @param callback - Função chamada a cada leitura válida da bússola
   */
  public start(callback: HeadingCallback_t): void {
    this.stop();

    if (!Compass.isSupported()) {
      console.error("Orientação do aparelho não suportada");
      return;
    }

    this._callback = callback;

    // Prioriza o evento de orientação absoluta, quando disponível.
    this._eventName = "ondeviceorientationabsolute" in window
      ? "deviceorientationabsolute"
      : "deviceorientation";

    window.addEventListener(this._eventName, this.handleOrientation);
  }

  /**
   * Encerra o monitoramento da orientação do aparelho.
   */
  public stop(): void {
    if (this._eventName) {
      window.removeEventListener(this._eventName, this.handleOrientation);
      this._eventName = null;
    }

    this._callback = null;
  }

  /**
   * Extrai a direção do aparelho em relação ao norte.
   *
   * No iOS, utiliza webkitCompassHeading.
   * No Android, converte alpha quando a leitura é absoluta.
   *
   * @returns Ângulo em graus, de 0 a 360, ou null se não houver direção válida
   */
  private static readHeading(event: DeviceOrientationWithCompass): number | null {
    // iOS: ângulo no sentido horário a partir do norte.
    if (typeof event.webkitCompassHeading === "number") {
      return event.webkitCompassHeading;
    }

    // Android: converte o alpha para o sentido horário.
    if (event.absolute && event.alpha !== null) {
      return (360 - event.alpha) % 360;
    }

    return null;
  }

  /**
   * Processa uma leitura do sensor e entrega o ângulo ao callback.
   */
  private handleOrientation = (event: Event): void => {
    const heading = Compass.readHeading(event as DeviceOrientationWithCompass);

    if (heading === null) return;

    this._callback?.(heading);
  };
}
