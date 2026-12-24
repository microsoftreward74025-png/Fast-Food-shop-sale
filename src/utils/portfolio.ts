import type { ProjectCategory, ProjectItem } from '../data/studioData';

export interface InquiryFormInput {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function formatProjectCountLabel(count: number): string {
  return count === 1 ? '1 Project' : `${count} Projects`;
}

export function findProjectById(
  projects: readonly ProjectItem[],
  id: string | null
): ProjectItem | null {
  if (!id) {
    return null;
  }
  return projects.find((project) => project.id === id) ?? null;
}

export function validateInquiry(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.projectType.trim()) {
    errors.projectType = 'Select a project discipline.';
  }

  if (!input.budget.trim()) {
    errors.budget = 'Select an estimated budget range.';
  }

  if (input.message.trim().length < 20) {
    errors.message = 'Share at least 20 characters about your site, scope, or timeline.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
