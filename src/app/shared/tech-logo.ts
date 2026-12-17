import { Component, input } from '@angular/core';

/** Simplified framework marks used on the Tech stack screen. */
@Component({
  selector: 'app-tech-logo',
  template: `
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      @switch (tech()) {
        @case ('react') {
          <g fill="none" stroke="#39c5e8" stroke-width="1.5"><ellipse cx="16" cy="16" rx="12" ry="4.6"/><ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)"/></g>
          <circle cx="16" cy="16" r="2" fill="#39c5e8"/>
        }
        @case ('next') {
          <circle cx="16" cy="16" r="15" fill="#000"/>
          <path d="M11 22V10h1.8l8.2 10.4M20.4 10v7" stroke="#fff" stroke-width="1.8" fill="none"/>
        }
        @case ('angular') {
          <path d="M16 2 3 6.6l2 17L16 30l11-6.4 2-17L16 2Z" fill="#dd0031"/>
          <path d="M16 2v28l11-6.4 2-17L16 2Z" fill="#c3002f"/>
          <path d="M16 7 8.5 23.5h2.8l1.5-3.8h6.4l1.5 3.8h2.8L16 7Zm2.2 10.4h-4.4L16 12l2.2 5.4Z" fill="#fff"/>
        }
        @case ('html') {
          <path d="m5 3 2 23 9 3 9-3 2-23H5Z" fill="#e44d26"/>
          <path d="M16 5.5v21.4l7.2-2.4 1.7-19H16Z" fill="#f16529"/>
          <path d="M10 10.5h12.3l-.3 3H13.4l.3 3h8l-.6 7-5.1 1.5-5.1-1.5-.3-4h3l.2 2 2.2.6 2.2-.6.2-2.8H10l-.8-8.2Z" fill="#fff" opacity=".0"/>
          <path d="M11 11h10.5l-.3 3h-7l.3 3h6.5l-.6 6-4.4 1.3L12 23l-.3-3.5h3l.1 1.8 1.2.4 1.2-.4.2-2.3H11.4L11 11Z" fill="#fff"/>
        }
      }
    </svg>
  `,
  styles: `:host { display: inline-flex; line-height: 0; }`,
})
export class TechLogo {
  readonly tech = input.required<string>();
}
