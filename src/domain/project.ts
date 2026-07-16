export type ProjectFormat = 'novel' | 'serial' | 'short_story' | 'article' | 'essay' | 'custom'

export interface ProjectBrief {
  format: ProjectFormat
  targetAudience: string
  genre: string
  toneGoals: string
  voiceGoals: string
  lengthGoal: string
  structureGoal: string
  contentBoundaries: string
  editorialPriorities: string[]
  warningBehavior: 'review_only' | 'soft_drafting_warnings'
  settingRules: string
}

export interface ProjectTemplateFile {
  relativePath: string
  content: string
}

export interface CreateProjectInput {
  workspacePath: string
  projectName: string
  brief: ProjectBrief
}

export interface ProjectFile {
  relativePath: string
  previewContent?: string
}

export interface CreatedProject {
  name: string
  rootPath: string
  files: ProjectFile[]
}

export function defaultFictionBrief(): ProjectBrief {
  return {
    format: 'novel',
    targetAudience: '',
    genre: '',
    toneGoals: '',
    voiceGoals: '',
    lengthGoal: '',
    structureGoal: '',
    contentBoundaries: '',
    editorialPriorities: ['continuity', 'clarity', 'repetition'],
    warningBehavior: 'review_only',
    settingRules: '',
  }
}

export function createFictionProjectFiles(projectName: string, brief: ProjectBrief): ProjectTemplateFile[] {
  return [
    {
      relativePath: 'Manuscript/Chapter 01.md',
      content: `# Chapter 01\n\nStart writing ${projectName} here.\n`,
    },
    {
      relativePath: 'Characters/README.md',
      content: '# Characters\n\nCreate character notes here.\n',
    },
    {
      relativePath: 'Lore/README.md',
      content: '# Lore\n\nWorld rules, magic, mythology, and recurring motifs.\n',
    },
    {
      relativePath: 'Locations/README.md',
      content: '# Locations\n\nPlaces, maps, travel notes, and atmosphere.\n',
    },
    {
      relativePath: 'Timeline/README.md',
      content: '# Timeline\n\nMajor events, scene order, injuries, travel, and reveals.\n',
    },
    {
      relativePath: 'Research/README.md',
      content: '# Research\n\nReference notes and source links.\n',
    },
    {
      relativePath: 'Planning/Project Brief.md',
      content: formatBriefMarkdown(projectName, brief),
    },
  ]
}

export function formatBriefMarkdown(projectName: string, brief: ProjectBrief): string {
  return `# Project Brief: ${projectName}\n\n## Format\n${brief.format}\n\n## Target audience\n${brief.targetAudience || 'Not set yet.'}\n\n## Genre\n${brief.genre || 'Not set yet.'}\n\n## Tone goals\n${brief.toneGoals || 'Not set yet.'}\n\n## Voice goals\n${brief.voiceGoals || 'Not set yet.'}\n\n## Length goal\n${brief.lengthGoal || 'Not set yet.'}\n\n## Structure goal\n${brief.structureGoal || 'Not set yet.'}\n\n## Content boundaries\n${brief.contentBoundaries || 'Not set yet.'}\n\n## Editorial priorities\n${brief.editorialPriorities.join(', ')}\n\n## Warning behavior\n${brief.warningBehavior}\n\n## Setting rules\n${brief.settingRules || 'Not set yet.'}\n`
}
