import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {

  @ViewChild('jobApplicationForm')jobApplicationForm !:NgForm;

  constructor(private _snackbar : SnackbarService) { }



  ngOnInit(): void {
  }

  onAdJobApplicationForm(){
    console.log(this.jobApplicationForm)
    this.jobApplicationForm.reset();
    this._snackbar.openSnackBar(`FORM IS VALID..JOB APPLIED..!!!`)

  }

}
