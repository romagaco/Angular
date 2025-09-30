import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services';
import { firstValueFrom } from 'rxjs';
import { CustomInputComponent } from '../../../components';


interface LoginForm {
  email: FormControl<string>;
  password: FormControl<string>;
}



@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CustomInputComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
    authService = inject(AuthService)

    loginForm = new FormGroup<LoginForm>({
      email: new FormControl("", {nonNullable: true, validators: [Validators.email, Validators.required] }),
      password: new FormControl("", { nonNullable: true, validators: [ Validators.required]})
    })

    async onSubmit() {
      if (this.loginForm.valid) {
        try {
          await firstValueFrom(this.authService.login(this.loginForm.getRawValue()));
        } catch (error) {
        console.error(error);
      } } 
      this.loginForm.reset();
    }   
}
