import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../../../auth/models/user';
import { UpdateUserService } from '../../services/update-user.service';
import { ToastrService } from 'ngx-toastr';
import { FormErrorMessagesComponent } from "../../../../../shared/components/form-error-messages/form-error-messages.component";
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-update-password',
  imports: [ReactiveFormsModule, FormErrorMessagesComponent, NgClass, RouterLink],
  templateUrl: './update-password.component.html',
  styleUrl: './update-password.component.scss'
})
export class UpdatePasswordComponent {
  errorMsg: string = ''
  resetPasswordForm!: FormGroup
  isLoading: boolean = false
  eyeToggleP: boolean = false
  eyeToggleR: boolean = false
  user: User = {} as User

  private readonly updateUserService = inject(UpdateUserService)
  private readonly router = inject(Router)
  private readonly fb = inject(FormBuilder)
  private readonly toaster = inject(ToastrService)

  ngOnInit(): void {
    if (typeof window != "undefined") {
      this.user = JSON.parse(localStorage.getItem('userData')!)
    }
    this.formInit()
  }

  formInit() {
    this.resetPasswordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
      rePassword: ['', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    })
  }

  getValues() {
    if (this.resetPasswordForm.valid) {
      this.isLoading = true
      this.updateUserService.changePassword(this.resetPasswordForm.value).subscribe({
        next: (res) => {
          if (res.message == 'success') {
            this.router.navigate(['/profile'])
            this.isLoading = false
            this.toaster.success("Password updated")
          }
        },
        error: (err) => {
          this.errorMsg = err.error.errors.msg
          this.isLoading = false
          this.toaster.error(this.errorMsg)
        }
      })
    } else {
      this.resetPasswordForm.markAllAsTouched()
    }
  }

  togglePasswordP() {
    this.eyeToggleP = !this.eyeToggleP
  }

  togglePasswordR() {
    this.eyeToggleR = !this.eyeToggleR
  }
}
