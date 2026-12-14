import { Component } from '@angular/core';
import Swal, { SweetAlertResult } from 'sweetalert2';

@Component({
  imports: [],
  selector: 'app-alerts',
  styleUrl: './alerts.css',
  templateUrl: './alerts.html',
})
export class Alerts {
  lastResult = 'No alert triggered yet';
  private countdownInterval: ReturnType<typeof setInterval> | null = null;

  ngOnDestroy(): void {
    this.clearCountdown();
  }

  private clearCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
  }

  // Reusable toast instance using Swal.mixin()
  private toastMixin = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    },
  });

  showBasicAlert(): void {
    Swal.fire('Basic Alert', 'SweetAlert2 is working in Angular!');
    this.lastResult = 'Basic alert opened';
  }

  showStatusAlert(icon: 'success' | 'error' | 'warning' | 'info' | 'question'): void {
    Swal.fire({
      title: `${icon.toUpperCase()} Alert`,
      text: `This dialog uses the built-in "${icon}" icon.`,
      icon,
      confirmButtonText: 'Got it',
    });
    this.lastResult = `Status alert shown (${icon})`;
  }

  async showConfirmDialog(): Promise<void> {
    const result: SweetAlertResult = await Swal.fire({
      title: 'Delete record?',
      text: 'You will not be able to recover this item.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
    });

    if (result.isConfirmed) {
      this.lastResult = 'Confirmed: record deleted';
      await Swal.fire('Deleted!', 'The record has been removed.', 'success');
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      this.lastResult = 'Cancelled by user';
      await Swal.fire('Cancelled', 'Your record is safe.', 'info');
    }
  }

  async showThreeButtonDialog(): Promise<void> {
    const result = await Swal.fire({
      title: 'Do you want to save the changes?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Save',
      denyButtonText: "Don't save",
      cancelButtonText: 'Cancel',
    });

    if (result.isConfirmed) {
      this.lastResult = 'Result: isConfirmed (Saved)';
      Swal.fire('Saved!', '', 'success');
    } else if (result.isDenied) {
      this.lastResult = 'Result: isDenied (Changes discarded)';
      Swal.fire('Changes are not saved', '', 'info');
    } else {
      this.lastResult = `Result: dismissed (${result.dismiss})`;
    }
  }

  async showInputWithValidation(): Promise<void> {
    const { value: email, isConfirmed } = await Swal.fire<string>({
      title: 'Enter your student email',
      input: 'email',
      inputLabel: 'Email address',
      inputPlaceholder: 'name@example.com',
      showCancelButton: true,
      confirmButtonText: 'Submit',
      inputValidator: (value) => {
        if (!value) {
          return 'You need to write an email address!';
        }
        if (!value.includes('@')) {
          return 'Please enter a valid email address.';
        }
        return null;
      },
    });

    if (isConfirmed && email) {
      this.lastResult = `Submitted email: ${email}`;
      Swal.fire({
        title: 'Email verified',
        text: `Entered: ${email}`,
        icon: 'success',
      });
    } else {
      this.lastResult = 'Input dialog cancelled or closed';
    }
  }

  async showAsyncPreConfirm(): Promise<void> {
    const result = await Swal.fire({
      title: 'Fetch user profile',
      input: 'text',
      inputPlaceholder: 'Enter username (try "octocat")',
      showCancelButton: true,
      confirmButtonText: 'Lookup',
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: async (username: string) => {
        if (!username?.trim()) {
          Swal.showValidationMessage('Username is required');
          return null;
        }
        try {
          const res = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username.trim())}`,
          );
          if (!res.ok) {
            return Swal.showValidationMessage(`User not found (HTTP ${res.status})`);
          }
          return await res.json();
        } catch {
          return Swal.showValidationMessage('Network error while fetching profile');
        }
      },
    });

    if (result.isConfirmed && result.value) {
      this.lastResult = `Loaded GitHub user: ${result.value.login}`;
      Swal.fire({
        title: result.value.name || result.value.login,
        text: `Public repos: ${result.value.public_repos}`,
        imageUrl: result.value.avatar_url,
        imageWidth: 96,
        imageAlt: `${result.value.login} avatar`,
      });
    }
  }

  // NEW: Select dropdown input
  async showSelectAlert(): Promise<void> {
    const { value: difficulty, isConfirmed } = await Swal.fire<string>({
      title: 'Select exam difficulty',
      input: 'select',
      inputOptions: {
        easy: 'Easy (Foundations)',
        medium: 'Medium (Promises & Validation)',
        hard: 'Hard (Mixins, Hooks & Async)',
      },
      inputPlaceholder: 'Choose a level',
      showCancelButton: true,
      inputValidator: (value) => (!value ? 'You must pick a difficulty level' : null),
    });

    if (isConfirmed && difficulty) {
      this.lastResult = `Selected difficulty: ${difficulty}`;
      Swal.fire('Level set', `Practicing at "${difficulty}" level.`, 'info');
    }
  }

  // NEW: Radio button group input
  async showRadioAlert(): Promise<void> {
    const inputOptions: Record<string, string> = {
      dark: 'Dark Theme',
      light: 'Light Theme',
      auto: 'Auto (System)',
    };

    const { value: chosenTheme, isConfirmed } = await Swal.fire<string>({
      title: 'Pick a popup theme',
      input: 'radio',
      inputOptions,
      inputValidator: (value) => (!value ? 'Please select one option!' : null),
    });

    if (isConfirmed && chosenTheme) {
      this.lastResult = `Chosen theme: ${chosenTheme}`;
      Swal.fire({
        title: `Theme: ${chosenTheme}`,
        theme: chosenTheme as 'dark' | 'light' | 'auto',
        icon: 'success',
      });
    }
  }

  // NEW: Checkbox confirmation (e.g., terms or destructive action check)
  async showCheckboxAlert(): Promise<void> {
    const { value: accepted, isConfirmed } = await Swal.fire<number>({
      title: 'Exam Rules',
      input: 'checkbox',
      inputValue: 0,
      inputPlaceholder: 'I understand that timers dismiss automatically when they expire',
      confirmButtonText: 'Continue',
      inputValidator: (result) => (!result ? 'You must check the box to continue' : null),
    });

    if (isConfirmed) {
      this.lastResult = `Checkbox confirmed (value: ${accepted})`;
      Swal.fire('Confirmed', 'You may begin.', 'success');
    }
  }

  // NEW: Lifecycle hooks (didOpen / willClose) with live millisecond countdown
  showLifecycleCountdown(): void {
    this.clearCountdown();

    Swal.fire({
      title: 'Live Countdown Alert',
      html: 'Closing in <b></b> ms',
      timer: 3000,
      timerProgressBar: true,
      didOpen: () => {
        const b = Swal.getPopup()?.querySelector('b');
        this.countdownInterval = setInterval(() => {
          const left = Swal.getTimerLeft();
          if (b && typeof left === 'number') {
            b.textContent = `${left}`;
          }
        }, 100);
      },
      willClose: () => {
        this.clearCountdown();
      },
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.timer) {
        this.lastResult = 'Countdown finished via DismissReason.timer';
      }
    });
  }

  // NEW: Draggable modal + custom colors & footer
  showDraggableCustomAlert(): void {
    Swal.fire({
      title: 'Draggable Modal',
      text: 'Drag me around the screen and inspect the footer.',
      icon: 'question',
      draggable: true,
      color: '#1e293b',
      background: '#f8fafc',
      footer: '<span>Tip: <code>draggable: true</code> enables pointer dragging</span>',
    });
    this.lastResult = 'Draggable modal opened';
  }

  // NEW: Programmatic close after a delay (Swal.close())
  showProgrammaticCloseDemo(): void {
    this.lastResult = 'Opening alert that closes programmatically in 2s...';
    Swal.fire({
      title: 'Auto-closing via Swal.close()',
      text: 'This modal will be closed by code after 2 seconds.',
      icon: 'info',
      showConfirmButton: false,
      allowOutsideClick: false,
      allowEscapeKey: false,
    });

    setTimeout(() => {
      Swal.close();
      this.lastResult = 'Closed programmatically with Swal.close()';
    }, 2000);
  }

  showToast(): void {
    this.toastMixin.fire({
      icon: 'success',
      title: 'Changes auto-saved!',
    });
    this.lastResult = 'Toast notification triggered';
  }

  showHtmlAndTimerAlert(): void {
    Swal.fire({
      title: 'Session Timeout Warning',
      html: 'Closing in <strong>3</strong> seconds. Use <code>html</code> carefully.',
      icon: 'info',
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: false,
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.timer) {
        this.lastResult = 'Alert closed automatically by timer';
      }
    });
  }
}
