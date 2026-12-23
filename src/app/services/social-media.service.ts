import { Injectable } from '@angular/core';
import { SocialMedia } from '../interfaces/socialMedia.interface';

@Injectable({
  providedIn: 'root'
})
export class SocialMediaService {
  private _socilaMedias: SocialMedia [] = [
    {
      name: { es: 'Correo', en: 'Email' },
      url: 'mailto:javikogutierrez64@gmail.com'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/JaviKo500'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/javier-gutierrez-70ba43142'
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/javier.gutierres.712'
    },
    {
      name: 'Telegram',
      url: 'https://t.me/Javiko500'
    },
    {
      name: 'Discord',
      url: 'https://discord.gg/nBrcxDaKEN'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/javiko500/'
    },
  ];

  get socialMedias(){
    return [...this._socilaMedias];
  }
  constructor() { }
}
