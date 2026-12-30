const DATA_CATEGORIES = ['data analytics', 'data']
const WEB_CATEGORIES = ['software engineering', 'fullstack', 'web']
const MOBILE_CATEGORIES = ['mobile app', 'mobile']

const VARIANTS = {
  data: {
    label: 'DATA',
    badgeClass: 'border-border bg-brand-200 text-accent',
  },
  web: {
    label: 'WEB',
    badgeClass: 'border-border bg-brand-100 text-textSecondary',
  },
  mobile: {
    label: 'MOBILE',
    badgeClass: 'border-border bg-brand-200 text-textSecondary',
  },
}

const resolveVariantKey = (category = '') => {
  const normalizedCategory = category.toLowerCase()

  if (DATA_CATEGORIES.some((item) => normalizedCategory.includes(item))) {
    return 'data'
  }

  if (WEB_CATEGORIES.some((item) => normalizedCategory.includes(item))) {
    return 'web'
  }

  if (MOBILE_CATEGORIES.some((item) => normalizedCategory.includes(item))) {
    return 'mobile'
  }

  return 'web'
}

export const resolveProjectCardVariant = (project) => {
  const variantKey = resolveVariantKey(project?.cardVariant ?? project?.category)

  return {
    ...VARIANTS[variantKey],
    label: VARIANTS[variantKey].label,
    key: variantKey,
  }
}
