import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { FormErrorMessagesComponent } from "../../../../../shared/components/form-error-messages/form-error-messages.component";
import { NgClass } from '@angular/common';
import { User } from '../../../../auth/models/user';
import { UpdateUserService } from '../../services/update-user.service';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-update-data',
  imports: [FormErrorMessagesComponent, NgClass, ReactiveFormsModule, RouterLink],
  templateUrl: './update-data.component.html',
  styleUrl: './update-data.component.scss'
})
export class UpdateDataComponent {

  errorMsg: string = ''
  updateForm!: FormGroup
  isLoading: boolean = false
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
    this.updateForm = this.fb.group({
      name: [this.user.name, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      email: [this.user.email, [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11), Validators.pattern(/^01\d{9}$/)]]
    })
  }


  getValues() {
    if (this.updateForm.valid) {
      this.isLoading = true
      this.updateUserService.updateUserData(this.updateForm.value).subscribe({
        next: (res) => {
          if (res.message == 'success') {
            this.router.navigate(['/profile'])
            this.isLoading = false
            this.toaster.success("Data updated")
            if (typeof window != 'undefined') {
              localStorage.setItem('userData', JSON.stringify(res.user))
            }
          }
        },
        error: (err) => {
          this.errorMsg = err.error.errors.msg
          this.isLoading = false
          this.toaster.error(this.errorMsg)
        }
      })
    } else {
      this.updateForm.markAllAsTouched()
    }
  }
}
