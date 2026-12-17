import { useState, useEffect, useCallback } from 'react';
import { pathFor } from '../lib/links';
import type { Page } from '../data/site';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import {
  SERVICE_CATEGORY_EVENT,
  categoryIdFromHash,
  consumePendingServiceCategory,
  hashForCategoryId,
} from '../lib/serviceNav';
import { ServicesHero } from '../components/services/ServicesHero';
import { CategoryHero } from '../components/services/CategoryHeroes';
import { ServicesExplorer } from '../components/services/ServicesExplorer';
import { ServiceImpactCalculator } from '../components/services/ServiceImpactCalculator';
import { ServiceComparisonSection } from '../components/services/ServiceComparisonSection';
import { DigitalWorkforceShowcase } from '../components/services/DigitalWorkforceShowcase';
import { IntegrationsEcosystem } from '../components/services/IntegrationsEcosystem';
import { RealProjectProof } from '../components/services/RealProjectProof';
import { ServicesExecutionMethod, ServicesFaqAndCta } from '../components/services/ServicesProcessAndFAQ';
import { ServiceAuditSection } from '../components/services/ServiceAuditSection';

const VALID_CATEGORY_IDS = new Set(SERVICE_CATEGORIES.map((c) => c.id));

function readInitialHeroCategory(): string | null {
  const pending = consumePendingServiceCategory();
  if (pending !== undefined) {
    return pending && VALID_CATEGORY_IDS.has(pending) ? pending : null;
  }
  if (typeof window !== 'undefined') {
    return categoryIdFromHash(window.location.hash);
  }
  return null;
}

export function ServicesPage({ navigate }: { navigate: (page: Page, id?: number) => void }) {
  // Read pending category / URL hash once so both Hero and Explorer initialize in lockstep.
  const [initialCategory] = useState<string | null>(readInitialHeroCategory);
  // null = default Services overview hero (/services); string = dedicated Category Hero (/services#<slug>)
  const [selectedHeroCategory, setSelectedHeroCategory] = useState<string | null>(initialCategory);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    initialCategory ?? 'ai-automation'
  );

  // Push /services or /services#<slug> into browser history for Back/Forward support
  const updateUrlForCategory = useCallback((categoryId: string | null) => {
    if (typeof window === 'undefined') return;
    const basePath = pathFor('services');
    const nextUrl = categoryId ? `${basePath}#${hashForCategoryId(categoryId)}` : basePath;
    const currentFull = `${window.location.pathname}${window.location.hash}`;
    if (currentFull !== nextUrl) {
      window.history.pushState({ page: 'services', category: categoryId }, '', nextUrl);
    }
  }, []);

  const handleSelectHeroAndServices = useCallback(
    (categoryId: string | null, opts?: { scrollTo?: 'top' | 'services' }) => {
      setSelectedHeroCategory(categoryId);
      if (categoryId && VALID_CATEGORY_IDS.has(categoryId)) {
        setActiveCategoryId(categoryId);
      }
      updateUrlForCategory(categoryId);

      if (typeof window !== 'undefined' && opts?.scrollTo === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (typeof document !== 'undefined' && opts?.scrollTo === 'services') {
        requestAnimationFrame(() => {
          document
            .getElementById('service-architecture')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    },
    [updateUrlForCategory]
  );

  // Sync with Navbar Mega Menu events, direct hash changes, and browser Back/Forward
  useEffect(() => {
    const syncFromLocation = () => {
      const cat = categoryIdFromHash(window.location.hash);
      setSelectedHeroCategory(cat);
      if (cat && VALID_CATEGORY_IDS.has(cat)) {
        setActiveCategoryId(cat);
      }
    };

    const onSelectCategory = (event: Event) => {
      const categoryId = (event as CustomEvent<{ categoryId: string | null }>).detail?.categoryId;
      if (categoryId === null) {
        setSelectedHeroCategory(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (categoryId && VALID_CATEGORY_IDS.has(categoryId)) {
        setSelectedHeroCategory(categoryId);
        setActiveCategoryId(categoryId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener(SERVICE_CATEGORY_EVENT, onSelectCategory);
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener(SERVICE_CATEGORY_EVENT, onSelectCategory);
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const scrollToServiceCards = () => {
    if (typeof document !== 'undefined') {
      document
        .getElementById('service-architecture')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="services-experience bg-white dark:bg-[#0B1120] transition-colors duration-300">
      {selectedHeroCategory ? (
        <CategoryHero
          categoryId={selectedHeroCategory}
          navigate={navigate}
          onResetOverview={() => handleSelectHeroAndServices(null, { scrollTo: 'top' })}
          onExploreClick={scrollToServiceCards}
        />
      ) : (
        <ServicesHero
          navigate={navigate}
          onJumpToCategory={(categoryId) =>
            handleSelectHeroAndServices(categoryId, { scrollTo: 'top' })
          }
        />
      )}

      <ServicesExplorer
        navigate={navigate}
        activeCategoryId={activeCategoryId}
        showAllCategories={selectedHeroCategory === null}
        onSelectCategory={(categoryId) =>
          handleSelectHeroAndServices(categoryId, { scrollTo: 'top' })
        }
      />

      {/* Interactive Business Impact / Cost Calculator tailored to the active service.
          AI & Automation has per-automation calculators on its case study pages instead. */}
      {activeCategoryId !== 'ai-automation' && (
        <ServiceImpactCalculator
          categoryId={activeCategoryId}
          navigate={navigate}
        />
      )}

      {/* Traditional vs Compromise vs WebSoul Comparison Matrix tailored to the active service */}
      <ServiceComparisonSection
        categoryId={activeCategoryId}
        navigate={navigate}
      />

      {selectedHeroCategory === 'ai-automation' && (
        <DigitalWorkforceShowcase navigate={navigate} />
      )}

      {(selectedHeroCategory === null || selectedHeroCategory === 'ai-automation') && (
        <RealProjectProof navigate={navigate} />
      )}

      <ServicesExecutionMethod />

      {/* Service-specific Free Audit Section directly under Our 5-Step Execution Method */}
      <ServiceAuditSection categoryId={activeCategoryId} />

      <ServicesFaqAndCta navigate={navigate} />

      <IntegrationsEcosystem />
    </div>
  );
}
