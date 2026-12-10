/**
 * LEADERSHIP & TEAM DIRECTORY (OPTIONAL)
 * -----------------------------------------------------------------
 * The "Meet the Team / Leadership" section on the About page is hidden
 * automatically while this array is empty.
 *
 * When Siddson Pharmaceuticals supplies verified leadership or medical-team
 * profiles, add entries below and the section will appear automatically with
 * department filter tabs and portrait slots.
 *
 * Expected shape:
 * {
 *   id: 'member-1',
 *   name: 'Vishnu Bhajantri',
 *   role: 'Director & Operations Lead',
 *   department: 'Leadership', // 'Leadership' | 'Quality & Regulatory' | 'Distribution'
 *   bio: 'Oversees brand strategy, third-party quality alignment, and partner support.',
 *   photoUrl: '',             // Optional portrait path in /public/images/
 * }
 */

export const TEAM_DEPARTMENTS = ['All', 'Leadership', 'Quality & Regulatory', 'Distribution'];

export const teamMembers = [];
