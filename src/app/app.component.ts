import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'formValidation1';

  @ViewChild('signUpForm') signUpForm !: NgForm

  userDetails = {
      answer: "Think Like a Monk",
      email: "jasmindoe@gmail.com",
      sectretQuestion: "FavBook",
      isSubscribr: true,
      mocPhone: "email",
      userName: "JasminDoe"
  }

  onSubmit(){
    if(this.signUpForm.valid){
        console.log(this.signUpForm)
        console.log(this.signUpForm.form.value)
    }
    this.signUpForm.reset()
    
  }

  onEdit(){
    this.signUpForm.form.patchValue(this.userDetails)
  }
}
