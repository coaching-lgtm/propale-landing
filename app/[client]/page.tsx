import { notFound } from 'next/navigation';
import { getClientConfig, getAllClientSlugs } from '@/lib/clients';
import {
  Header,
  Hero,
  Section,
  ProgramContext,
  NeedsSection,
  ApproachSection,
  ModuleTimeline,
  PricingBlock,
  MethodsSection,
  KPICard,
  ResourceLinks,
  TrackingPlaceholder,
  ClientNotes,
} from '@/components';
import {
  ClipboardList,
  Rocket,
  Calendar,
  Coins,
  TrendingUp,
  Link as LinkIcon,
  BarChart3,
  Lightbulb,
  Wrench,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ client: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllClientSlugs();
  return slugs.map((slug) => ({
    client: slug,
  }));
}

export default async function ClientPage({ params }: PageProps) {
  const { client } = await params;
  const config = getClientConfig(client);

  if (!config) {
    notFound();
  }

  const { colors, content } = config;

  return (
    <div
      className="min-h-screen bg-gray-50"
      style={{
        ['--color-primary' as string]: colors.primary,
        ['--color-accent' as string]: colors.accent,
      }}
    >
      <Header config={config} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero */}
        <Hero
          welcome={content.welcome}
          clientName={config.clientName}
          accentColor={colors.accent}
          primaryColor={colors.primary}
        />

        {/* Sections */}
        <div className="space-y-6">
          {/* Pourquoi ce nouveau format ? */}
          {content.programContext && (
            <Section
              title={content.programContext.title}
              icon={<Lightbulb className="w-5 h-5" />}
              accentColor={colors.accent}
              defaultOpen={true}
            >
              <ProgramContext context={content.programContext} accentColor={colors.accent} />
            </Section>
          )}

          {/* Rappel des besoins */}
          <Section
            title={content.needs.title}
            icon={<ClipboardList className="w-5 h-5" />}
            accentColor={colors.primary}
            defaultOpen={false}
          >
            <NeedsSection needs={content.needs} accentColor={colors.accent} />
          </Section>

          {/* Mon accompagnement */}
          <Section
            title={content.approach.title}
            icon={<Rocket className="w-5 h-5" />}
            accentColor={colors.primary}
            defaultOpen={false}
          >
            <ApproachSection approach={content.approach} accentColor={colors.accent} />
          </Section>

          {/* Les modules */}
          <Section
            title={content.modules.title}
            icon={<Calendar className="w-5 h-5" />}
            accentColor={colors.primary}
            defaultOpen={false}
          >
            <div className="space-y-6">
              <ModuleTimeline
                sessions={content.modules.sessions}
                individualSessions={content.modules.individualSessions}
                accentColor={colors.accent}
              />

              {/* Shadowing - seulement si présent */}
              {content.modules.shadowing && content.modules.shadowing.frequency && (
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Shadowing des Revues de Pipe
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">Fréquence :</span> {content.modules.shadowing.frequency}
                  </p>
                  <ul className="space-y-2">
                    {content.modules.shadowing.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: colors.accent }}
                        />
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Signature */}
              <div className="text-center py-6 border-t border-gray-200">
                <p className="font-bold text-gray-900 mb-3">{content.modules.signature.tagline}</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {content.modules.signature.principles.map((principle, i) => (
                    <span key={i} className="text-sm text-gray-600">{principle}</span>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          {/* Investissement */}
          <Section
            title={content.investment.title}
            icon={<Coins className="w-5 h-5" />}
            accentColor={colors.primary}
            defaultOpen={false}
          >
            <PricingBlock
              investment={content.investment}
              accentColor={colors.accent}
              primaryColor={colors.primary}
            />
          </Section>

          {/* Méthodes & Livrables */}
          {content.methods && (
            <Section
              title={content.methods.title}
              icon={<Wrench className="w-5 h-5" />}
              accentColor={colors.primary}
              defaultOpen={false}
            >
              <MethodsSection methods={content.methods} accentColor={colors.accent} />
            </Section>
          )}

          {/* KPIs */}
          <Section
            title={content.kpis.title}
            icon={<TrendingUp className="w-5 h-5" />}
            accentColor={colors.accent}
            defaultOpen={false}
          >
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {content.kpis.results.map((kpi, i) => (
                  <KPICard
                    key={i}
                    company={kpi.company}
                    emoji={kpi.emoji}
                    metric={kpi.metric}
                    value={kpi.value}
                    description={kpi.description}
                    accentColor={colors.accent}
                  />
                ))}
              </div>
              <p className="text-center text-gray-500 italic">{content.kpis.futureNote}</p>
            </div>
          </Section>

          {/* Ressources */}
          <Section
            title="Ressources"
            icon={<LinkIcon className="w-5 h-5" />}
            accentColor={colors.primary}
            defaultOpen={true}
          >
            <ResourceLinks resources={content.resources} accentColor={colors.accent} />
          </Section>

          {/* Tableaux de suivi (placeholder) */}
          <Section
            title="Tableaux de suivi"
            icon={<BarChart3 className="w-5 h-5" />}
            accentColor={colors.primary}
            defaultOpen={false}
          >
            <TrackingPlaceholder accentColor={colors.accent} />
          </Section>

          {/* Notes client */}
          <ClientNotes clientSlug={config.slug} accentColor={colors.accent} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {config.contactName} Coaching. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
