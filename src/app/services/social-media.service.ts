import { Injectable } from '@angular/core';
import { SocialMedia } from '../interfaces/socialMedia.interface';

@Injectable({
  providedIn: 'root'
})
export class SocialMediaService {
  private _socilaMedias: SocialMedia [] = [
    {
      name: 'Correo',
      icon: 'fa-regular fa-envelope fa-2xl',
      url: 'mailto:javikogutierrez64@gmail.com'
    },
    {
      name: 'GitHub',
      icon: 'fa-brands fa-github fa-2xl',
      url: 'https://github.com/JaviKo500'
    },
    {
      name: 'LinkedIn',
      icon: 'fa-brands fa-linkedin fa-2xl',
      url: 'https://www.linkedin.com/in/javier-gutierrez-70ba43142'
    },
    {
      name: 'Facebook',
      icon: 'fa-brands fa-facebook fa-2xl',
      url: 'https://www.facebook.com/javier.gutierres.712'
    },
    {
      name: 'Telegram',
      icon: 'fa-brands fa-telegram fa-2xl',
      url: 'https://t.me/Javiko500'
    },
    {
      name: 'Discord',
      icon: 'fa-brands fa-discord fa-2xl',
      url: 'https://discord.gg/nBrcxDaKEN'
    },
    {
      name: 'Instagram',
      icon: 'fa-brands fa-instagram fa-2xl',
      url: 'https://www.instagram.com/javiko500/'
    },
  ];

  get socialMedias(){
    return [...this._socilaMedias];
  }
  constructor() { }
}
