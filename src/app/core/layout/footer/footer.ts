import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import {
  FOOTER_HELPFUL_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_LINK_GROUPS,
} from './footer.config';

@Component({
  imports: [
    RouterLink,
    LucideDynamicIcon,
  ],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly currentYear = new Date().getFullYear();
  protected readonly linkGroups = FOOTER_LINK_GROUPS;
  protected readonly helpfulLinks = FOOTER_HELPFUL_LINKS;
  protected readonly legalLinks = FOOTER_LEGAL_LINKS;
}
