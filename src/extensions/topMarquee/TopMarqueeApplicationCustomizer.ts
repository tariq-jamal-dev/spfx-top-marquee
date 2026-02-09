import { override } from '@microsoft/decorators';
import { BaseApplicationCustomizer, PlaceholderContent, PlaceholderName } from '@microsoft/sp-application-base';
import styles from './TopMarquee.module.scss';

export interface ITopMarqueeProperties {
  message: string;
  speed: number;
  backgroundColor: string;
  enabled: boolean;
}

export default class TopMarqueeApplicationCustomizer extends BaseApplicationCustomizer<ITopMarqueeProperties> {
  private _topPlaceholder: PlaceholderContent | undefined;

  @override
  public onInit(): Promise<void> {
    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceholders);
    return Promise.resolve();
  }

  private _renderPlaceholders(): void {
    if (this.properties.enabled === false) {
      return;
    }
    
    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top);

      if (this._topPlaceholder && this._topPlaceholder.domElement) {
        const message = this.properties.message || '';
      
        this._topPlaceholder.domElement.innerHTML = `
          <div class="${styles.marqueeWrapper}">
            <div class="${styles.marqueeContent}">
              ${message}
            </div>
          </div>`;

          const container = this._topPlaceholder.domElement
            .querySelector(`.${styles.marqueeWrapper}`) as HTMLElement;

          const text = this._topPlaceholder.domElement
            .querySelector(`.${styles.marqueeContent}`) as HTMLElement;

          container.style.backgroundColor =
           this.properties.backgroundColor || '#0078d4';

          setTimeout(()=>{
            const containerWidth = container.offsetWidth;
            const textWidth = text.scrollWidth;

            const speed = this.properties.speed || 15;
            const duration = (textWidth + containerWidth) / (speed * 10);

            console.log(containerWidth);
            console.log(textWidth);
            console.log(duration);

            text.style.animationDuration = `${duration}s`;
          }, 100);

      }
    }
  }
}