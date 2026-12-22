import { ErrorHandler } from "@angular/core";

export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any) {
    const errorMessage = error?.message ?? 'unknown';
    alert(`An error occurred: ${errorMessage}`);
    console.error(GlobalErrorHandler.name, {error});
  }
}
