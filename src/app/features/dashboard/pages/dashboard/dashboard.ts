import { Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { AuthState } from '../../../../core/auth/auth-state';

export type TicketStatus =
  | 'Open'
  | 'In Progress'
  | 'Awaiting Your Response'
  | 'Resolved';

export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface DashboardTicket {
  id: string;
  subject: string;
  category: string;
  summary: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignedAgent: string;
  agentRole: string;
  lastUpdated: string;
  updatedMinutesAgo: number;
  hasNewReply?: boolean;
}

const SAMPLE_TICKETS: DashboardTicket[] = [
  {
    id: 'RES-2489',
    subject: 'SAML single sign-on redirect loop after MFA step',
    category: 'Account & Access',
    summary: 'Chrome 122 Okta IdP authentication redirect failing',
    status: 'Awaiting Your Response',
    priority: 'Urgent',
    assignedAgent: 'Marcus Vance',
    agentRole: 'Sr. Support Eng',
    lastUpdated: '14m ago',
    updatedMinutesAgo: 14,
    hasNewReply: true,
  },
  {
    id: 'RES-2475',
    subject: 'Intermittent 502 Bad Gateway during automated morning batch sync',
    category: 'Technical Issue',
    summary: 'Occurs between 08:00 - 08:30 UTC during heavy load',
    status: 'In Progress',
    priority: 'High',
    assignedAgent: 'Elena Rostova',
    agentRole: 'Tech Lead',
    lastUpdated: '2h ago',
    updatedMinutesAgo: 120,
  },
  {
    id: 'RES-2460',
    subject: 'Need annual subscription invoice split by cost center',
    category: 'Billing',
    summary: 'Departmental allocation breakdown requested for finance team',
    status: 'Awaiting Your Response',
    priority: 'Medium',
    assignedAgent: 'David Kim',
    agentRole: 'Customer Success',
    lastUpdated: '5h ago',
    updatedMinutesAgo: 300,
    hasNewReply: true,
  },
  {
    id: 'RES-2432',
    subject: 'UI table pagination buttons freezing on Safari macOS 14.3',
    category: 'Bug Report',
    summary: 'Next button becomes unclickable when filtering active lists',
    status: 'Open',
    priority: 'High',
    assignedAgent: 'Assigning...',
    agentRole: 'Triage Queue',
    lastUpdated: 'Yesterday',
    updatedMinutesAgo: 1440,
  },
  {
    id: 'RES-2418',
    subject: 'Update corporate tax ID on quarterly recurring receipts',
    category: 'Billing',
    summary: 'Corrected VAT registration ID applied to billing profile',
    status: 'Resolved',
    priority: 'Low',
    assignedAgent: 'Rachel Adams',
    agentRole: 'Billing Ops',
    lastUpdated: '3d ago',
    updatedMinutesAgo: 4320,
  },
  {
    id: 'RES-2390',
    subject: 'Request for guidance on setting up custom webhook retention period',
    category: 'Other',
    summary: 'Documentation link and best practice sample provided',
    status: 'Resolved',
    priority: 'Low',
    assignedAgent: 'David Kim',
    agentRole: 'Customer Success',
    lastUpdated: 'Oct 12, 2024',
    updatedMinutesAgo: 10080,
  },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly authState = inject(AuthState);

  readonly currentUser = this.authState.currentUser;
  readonly isProfileLoading = this.authState.isProfileLoading;
  readonly profileError = this.authState.profileError;

  readonly searchQuery = signal('');
  readonly selectedStatus = signal<TicketStatus | 'All'>('All');
  readonly selectedPriority = signal<TicketPriority | 'All'>('All');
  readonly sortBy = signal<'recent' | 'oldest' | 'priority'>('recent');

  readonly tickets = signal<DashboardTicket[]>(SAMPLE_TICKETS);

  readonly openCount = computed(
    () =>
      this.tickets().filter(
        (t) => t.status === 'Open' || t.status === 'In Progress',
      ).length,
  );

  readonly awaitingResponseCount = computed(
    () =>
      this.tickets().filter((t) => t.status === 'Awaiting Your Response')
        .length,
  );

  readonly resolvedCount = computed(
    () => this.tickets().filter((t) => t.status === 'Resolved').length,
  );

  readonly filteredTickets = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const status = this.selectedStatus();
    const priority = this.selectedPriority();
    const sort = this.sortBy();

    const priorityRank: Record<TicketPriority, number> = {
      Urgent: 0,
      High: 1,
      Medium: 2,
      Low: 3,
    };

    return this.tickets()
      .filter((ticket) => {
        if (status !== 'All' && ticket.status !== status) {
          return false;
        }
        if (priority !== 'All' && ticket.priority !== priority) {
          return false;
        }
        if (!query) {
          return true;
        }
        return (
          ticket.id.toLowerCase().includes(query) ||
          ticket.subject.toLowerCase().includes(query) ||
          ticket.category.toLowerCase().includes(query) ||
          ticket.summary.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => {
        if (sort === 'oldest') {
          return b.updatedMinutesAgo - a.updatedMinutesAgo;
        }
        if (sort === 'priority') {
          return priorityRank[a.priority] - priorityRank[b.priority];
        }
        return a.updatedMinutesAgo - b.updatedMinutesAgo;
      });
  });

  readonly hasActiveFilters = computed(
    () =>
      this.searchQuery().trim().length > 0 ||
      this.selectedStatus() !== 'All' ||
      this.selectedPriority() !== 'All',
  );

  setStatusFilter(status: TicketStatus | 'All'): void {
    this.selectedStatus.set(status);
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  onStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as
      | TicketStatus
      | 'All';
    this.selectedStatus.set(value);
  }

  onPriorityChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as
      | TicketPriority
      | 'All';
    this.selectedPriority.set(value);
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as
      | 'recent'
      | 'oldest'
      | 'priority';
    this.sortBy.set(value);
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.selectedStatus.set('All');
    this.selectedPriority.set('All');
  }

  statusClass(status: TicketStatus): string {
    switch (status) {
      case 'Open':
        return 'badge-open';
      case 'In Progress':
        return 'badge-progress';
      case 'Awaiting Your Response':
        return 'badge-awaiting';
      case 'Resolved':
        return 'badge-resolved';
    }
  }

  priorityClass(priority: TicketPriority): string {
    switch (priority) {
      case 'Urgent':
        return 'priority-urgent';
      case 'High':
        return 'priority-high';
      case 'Medium':
        return 'priority-medium';
      case 'Low':
        return 'priority-low';
    }
  }

  priorityIcon(priority: TicketPriority): string {
    switch (priority) {
      case 'Urgent':
        return 'error_outline';
      case 'High':
        return 'arrow_upward';
      case 'Medium':
        return 'remove';
      case 'Low':
        return 'arrow_downward';
    }
  }

  logout(): void {
    this.authState.logout();
  }
}
