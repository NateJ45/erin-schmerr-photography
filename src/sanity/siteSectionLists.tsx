// Safe to edit by hand
// =============================================================================
// siteSectionLists - this site's blocks, offered by the shared sections list
// =============================================================================
// The shared Studio interface (src/sanity/interface/sectionPicker) gives every
// sections list its own input, in place of the one in the schema file. That
// input offers every type the list accepts, so this puts this site's two rules
// back in front of it (src/lib/section-choices.ts).
//
// The same rules are in `sections.allow` (studioInterface.config.ts), which the
// outline beside the live preview reads. This wrapper narrows the form's list.
//
// Used once, in sanity.config.ts, around `studio.types(...)`. With
// `editor.sections: false` in studioInterface.config.ts it changes nothing.
// =============================================================================

import { useMemo } from 'react';
import { useFormValue, type ArrayOfObjectsInputProps } from 'sanity';
import { narrowedChoices, siteChoices } from '../lib/section-choices';
import { sectionEditorOn } from '../lib/studio-interface';
import { PageBuilderInput as SitePageBuilderInput } from './components/PageBuilderInput';
import { SESSIONS_SLUG } from './components/SessionsPageBuilderInput'; // scaffold: sessions
import { PageBuilderInput as SharedSectionList } from './interface/sectionPicker/PageBuilderInput';
import { SITE_BLOCK_TYPES } from './schemaTypes/sections';
import { SESSION_SECTION_TYPES } from './schemaTypes/sessionSections'; // scaffold: sessions

export function SiteSectionList(props: ArrayOfObjectsInputProps) {
  const { schemaType, value } = props;
  const slug = useFormValue(['slug', 'current']);
  const offered = useMemo(() => {
    const present = ((value ?? []) as { _type?: string }[]).flatMap((s) => s?._type ?? []);
    let list = schemaType;
    // scaffold:start sessions
    if (slug === SESSIONS_SLUG) {
      list = narrowedChoices(list, SESSION_SECTION_TYPES, present);
    }
    // scaffold:end
    return siteChoices(list, SITE_BLOCK_TYPES, present);
  }, [schemaType, slug, value]);
  return <SharedSectionList {...props} schemaType={offered} />;
}

interface Field {
  options?: object;
  components?: { input?: unknown };
}

export function withSiteSectionLists<T>(types: T[]): T[] {
  if (!sectionEditorOn()) return types;
  const fix = (f: Field): Field => {
    const input = f.components?.input;
    if (input !== SharedSectionList && input !== SitePageBuilderInput) return f;
    return {
      ...f,
      // The same options the shared code sets (withSectionLists.ts).
      options: {
        ...f.options,
        modal: { type: 'dialog', width: 2 },
        // Never 'add' or 'copy' here: without them editors lose Paste and Copy.
        disableActions: ['addBefore', 'addAfter'],
        collapseItemsAfter: false,
      },
      components: { ...f.components, input: SiteSectionList },
    };
  };
  return types.map((raw) => {
    const t = raw as { fields?: Field[] };
    return Array.isArray(t.fields) ? ({ ...t, fields: t.fields.map(fix) } as T) : raw;
  });
}
