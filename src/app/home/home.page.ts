import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  email: string = '';
  password: string = '';

  constructor(private alertController: AlertController, private router: Router) {}

  isFormValid(): boolean {
    return this.email.trim() !== '' &&
           this.password.trim() !== '' &&
           this.email.includes('@') &&
           this.password.length >= 6;
  }

  async onLogin() {
    if (this.isFormValid()) {
      if (this.email === 'reyes.dustin2020@gmail.com' && this.password === 'admin123') {
        // Successful login
        const alert = await this.alertController.create({
          header: 'Login Successful',
          message: 'Welcome to MindHaven!',
          buttons: ['OK']
        });
        await alert.present();
        console.log('Login successful');
        // Redirect to home-page
        this.router.navigate(['/home-page']);
      } else {
        // Failed login
        const alert = await this.alertController.create({
          header: 'Login Failed',
          message: 'Invalid email or password. Please try again.',
          buttons: ['OK']
        });
        await alert.present();
        console.log('Login failed');
      }
    }
  }

  async onForgotPassword() {
    const alert = await this.alertController.create({
      header: 'Forgot Password',
      message: 'Password reset functionality would be implemented here.',
      buttons: ['OK']
    });
    await alert.present();
  }

  async onSignUp() {
    const alert = await this.alertController.create({
      header: 'Sign Up',
      message: 'Sign up functionality would be implemented here.',
      buttons: ['OK']
    });
    await alert.present();
  }

}
