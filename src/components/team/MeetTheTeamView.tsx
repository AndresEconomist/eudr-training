import React from 'react';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules } from '../../rules/rulesLoader';
import { LegalDisclaimerContent } from '../legal/LegalDisclaimerModal';
import andresPhoto from '../../assets/andres-f-garcia.jpg';
import irynaPhoto from '../../assets/team/iryna.jpg';
import klasPhoto from '../../assets/team/klas.jpg';
import olmanPhoto from '../../assets/team/olman.jpg';

interface TeamMember {
  name: string;
  photo: string;
  roleFr: string;
  roleEn: string;
  roleEs: string;
  bioFr: string;
  bioEn: string;
  bioEs: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Andres F. Garcia',
    photo: andresPhoto,
    roleFr: 'Économiste senior · Banque mondiale Finance, Compétitivité & Innovation GP (Paris)',
    roleEn: 'Senior Economist · World Bank Finance, Competitiveness & Innovation GP (Paris)',
    roleEs: 'Economista sénior · Banco Mundial Finanzas, Competitividad e Innovación GP (París)',
    bioFr:
      'Spécialisé dans le développement du secteur privé, la création d’emplois, la croissance industrielle verte et les chaînes de valeur durables en Afrique centrale et de l’Ouest — conseillant les gouvernements du Bassin du Congo sur leurs réponses nationales au RDUE et dirigeant des initiatives d’emploi au Ghana. Plus de 15 ans à la Banque mondiale en Afrique, Asie, Amérique latine et contextes fragiles, avec 20+ publications sur l’agriculture, l’innovation, la numérisation et les ZES ; PhD en économie agricole (Purdue University).',
    bioEn:
      'Specializes in private sector development, job creation, green industrial growth, and sustainable value chains across Central and West Africa—advising Congo Basin governments on national EUDR responses and leading job-creation initiatives in Ghana. Over 15 years at the World Bank across Africa, Asia, Latin America, and fragile contexts, with 20+ publications on agriculture, innovation, digitalization, and SEZs; PhD in Agricultural Economics (Purdue University).',
    bioEs:
      'Especializado en desarrollo del sector privado, creación de empleo, crecimiento industrial verde y cadenas de valor sostenibles en África Central y Occidental — asesorando a los gobiernos de la Cuenca del Congo sobre sus respuestas nacionales al EUDR y liderando iniciativas de empleo en Ghana. Más de 15 años en el Banco Mundial en África, Asia, América Latina y contextos frágiles, con más de 20 publicaciones sobre agricultura, innovación, digitalización y ZEE; PhD en Economía Agrícola (Purdue University).'
  },
  {
    name: 'Iryna Sikora',
    photo: irynaPhoto,
    roleFr: 'Économiste senior · Banque mondiale Commerce, Compétitivité & Entreprises GP (Washington, D.C.)',
    roleEn: 'Senior Economist · World Bank Trade, Competitiveness & Business GP (Washington, D.C.)',
    roleEs: 'Economista sénior · Banco Mundial Comercio, Competitividad y Empresas GP (Washington, D.C.)',
    bioFr:
      'Spécialisée en commerce international, changement climatique et économie de la régulation — dirigeant les travaux sur les mesures non tarifaires, l’infrastructure qualité et la facilitation du commerce pour les règlements européens tels que le MACF (CBAM) et le RDUE. Ancienne responsable politique chez Ricardo Energy & Environment, KPMG España, au ministère de l’Énergie du Chili et chez Frontier Economics ; PhD en économie quantitative (Université d’Alicante).',
    bioEn:
      'Specializes in international trade, climate change, and regulatory economics—leading work on Non-Tariff Measures, Quality Infrastructure, and Trade Facilitation for EU regulations such as CBAM and EUDR. Former senior policy roles at Ricardo Energy & Environment, KPMG España, Chile’s Ministry of Energy, and Frontier Economics; PhD in Quantitative Economics (University of Alicante).',
    bioEs:
      'Especializada en comercio internacional, cambio climático y economía de la regulación — liderando trabajos sobre medidas no arancelarias, infraestructura de la calidad y facilitación del comercio para reglamentos europeos como CBAM y EUDR. Anteriores cargos directivos en Ricardo Energy & Environment, KPMG España, el Ministerio de Energía de Chile y Frontier Economics; PhD en Economía Cuantitativa (Universidad de Alicante).'
  },
  {
    name: 'Klas Sander',
    photo: klasPhoto,
    roleFr: 'Économiste environnemental senior · Banque mondiale (Washington, D.C.)',
    roleEn: 'Senior Environmental Economist · World Bank (Washington, D.C.)',
    roleEs: 'Economista ambiental sénior · Banco Mundial (Washington, D.C.)',
    bioFr:
      'Travaille sur la foresterie, l’économie des ressources naturelles, le changement climatique et le financement durable de la bioéconomie en Afrique, Asie, Amérique latine et Pacifique. Titulaire d’un PhD et d’un MSc en foresterie et développement rural (Université de Göttingen, chercheur invité à UC Berkeley) et d’un MSc en économie agricole et des ressources naturelles (Imperial College London).',
    bioEn:
      'Focuses on forestry, natural resource economics, climate change, and sustainable bioeconomy finance across Africa, Asia, Latin America, and the Pacific. Holds a PhD and MSc in Forestry and Rural Development (University of Göttingen, visiting research at UC Berkeley) and an MSc in Agricultural and Natural Resources Economics (Imperial College London).',
    bioEs:
      'Centrado en silvicultura, economía de los recursos naturales, cambio climático y financiación sostenible de la bioeconomía en África, Asia, América Latina y el Pacífico. Doctor (PhD) y máster en Silvicultura y Desarrollo Rural (Universidad de Göttingen, estancia de investigación en UC Berkeley) y máster en Economía Agrícola y de Recursos Naturales (Imperial College London).'
  },
  {
    name: 'Olman Serrano',
    photo: olmanPhoto,
    roleFr: 'Directeur des industries du bois · CRS Carbon Revenue Services (Rome)',
    roleEn: 'Director of Wood Industries · CRS Carbon Revenue Services (Rome)',
    roleEs: 'Director de Industrias de la Madera · CRS Carbon Revenue Services (Roma)',
    bioFr:
      'Spécialiste international des forêts tropicales et des industries du bois ; ancien président de l’ATIBT (2019–2022) et 25 ans d’expérience à la FAO (Fonctionnaire forestier principal sur la transformation et le commerce du bois, et Représentant de la FAO en Guinée équatoriale et au Mozambique). BSc en ingénierie du bois (Technische Hochschule Rosenheim, Allemagne).',
    bioEn:
      'International tropical forestry and wood industries specialist; former President of ATIBT (2019–2022) and 25-year FAO veteran (Senior Forestry Officer on wood processing & trade, and FAO Representative in Equatorial Guinea and Mozambique). BSc in Woodworking Engineering (Technische Hochschule Rosenheim, Germany).',
    bioEs:
      'Especialista internacional en silvicultura tropical e industrias de la madera; expresidente de ATIBT (2019–2022) y 25 años de trayectoria en la FAO (Oficial Forestal Principal en transformación y comercio de la madera, y Representante de la FAO en Guinea Ecuatorial y Mozambique). Grado en Ingeniería de la Madera (Technische Hochschule Rosenheim, Alemania).'
  }
];

export const MeetTheTeamView: React.FC = () => {
  const { navigate } = useAppState();
  const { tri } = useI18n();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Page Header */}
      <header className="space-y-2 border-b border-[#DDD8CC] pb-5">
        <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
          {tri(
            'Groupe de la Banque mondiale • Fonds fiduciaire Umbrella Facility for Trade',
            'World Bank Group • Umbrella Facility for Trade Trust Fund',
            'Grupo Banco Mundial • Fondo Fiduciario Umbrella Facility for Trade'
          )}
        </div>
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-7 w-7 shrink-0 text-[#0C291E]" />
          <h1 className="font-editorial text-2xl font-bold text-[#0C291E] sm:text-3xl">
            {tri(
              'Équipe du projet & Remerciements',
              'Project Team & Acknowledgements',
              'Equipo del proyecto y Agradecimientos'
            )}
          </h1>
        </div>
        <p className="max-w-3xl text-sm text-slate-600">
          {tri(
            'Cette formation opérationnelle a été préparée par une équipe du Groupe de la Banque mondiale et financée par le Fonds fiduciaire Umbrella Facility for Trade.',
            'This practical training was prepared by a team from the World Bank Group and financed by the Umbrella Facility for Trade Trust Fund.',
            'Esta formación operativa fue preparada por un equipo del Grupo Banco Mundial y financiada por el Fondo Fiduciario Umbrella Facility for Trade.'
          )}
        </p>
      </header>

      {/* Funding Banner */}
      <section className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-5 py-4 text-xs leading-relaxed text-emerald-950 sm:text-sm">
        <strong className="font-bold">
          {tri(
            'Financement & Crédit institutionnel :',
            'Financing & Institutional Credit:',
            'Financiación y Crédito institucional:'
          )}
        </strong>{' '}
        {tri(
          'Préparé par une équipe du Groupe de la Banque mondiale et financé par le Fonds fiduciaire Umbrella Facility for Trade pour accompagner les acteurs de la filière bois du Bassin du Congo dans la préparation au RDUE.',
          'Prepared by a team from the World Bank Group and financed by the Umbrella Facility for Trade Trust Fund to support Congo Basin timber value-chain actors in preparing for EUDR implementation.',
          'Preparado por un equipo del Grupo Banco Mundial y financiado por el Fondo Fiduciario Umbrella Facility for Trade para apoyar a los actores de la cadena de valor de la madera de la Cuenca del Congo en su preparación para el EUDR.'
        )}
      </section>

      {/* 2-Column Team Grid */}
      <section className="grid gap-5 md:grid-cols-2">
        {TEAM_MEMBERS.map((member) => (
          <article
            key={member.name}
            className="flex flex-col gap-4 rounded-2xl border border-[#DDD8CC] bg-white p-5 shadow-xs sm:p-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-emerald-700/20 bg-slate-100 shadow-xs">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-editorial text-lg font-bold text-[#0C291E]">{member.name}</h2>
                <p className="mt-0.5 text-xs font-semibold leading-snug text-emerald-800">
                  {tri(member.roleFr, member.roleEn, member.roleEs)}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
              {tri(member.bioFr, member.bioEn, member.bioEs)}
            </p>
          </article>
        ))}
      </section>

      {/* Program Card */}
      <section className="rounded-2xl border border-[#DDD8CC] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="font-editorial text-base font-bold text-[#0C291E] sm:text-lg">
          {tri(
            'Programme pour des économies forestières durables dans le Bassin du Congo (SCBFEP)',
            'Sustainable Congo Basin Forest Economies Program (SCBFEP)',
            'Programa para Economías Forestales Sostenibles en la Cuenca del Congo (SCBFEP)'
          )}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
          {tri(
            'Ce programme RDUE soutient la mise en œuvre du Sustainable Congo Basin Forest Economies Program (SCBFEP) — une initiative régionale de la Banque mondiale de 1,02 milliard de dollars visant à améliorer la gestion forestière, renforcer les chaînes de valeur légales du bois et créer des emplois durables.',
            'This EUDR program supports the implementation of the Sustainable Congo Basin Forest Economies Program (SCBFEP)—a $1.02 billion World Bank regional initiative to improve forest management, strengthen legal timber value chains, and create sustainable jobs.',
            'Este programa sobre el EUDR apoya la implementación del Sustainable Congo Basin Forest Economies Program (SCBFEP), una iniciativa regional del Banco Mundial de 1.020 millones de dólares para mejorar la gestión forestal, fortalecer las cadenas de valor legales de la madera y crear empleos sostenibles.'
          )}
        </p>
      </section>

      {/* Feedback Card */}
      <section className="rounded-2xl border border-[#DDD8CC] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="font-editorial text-base font-bold text-[#0C291E] sm:text-lg">
          {tri('Commentaires & Suggestions', 'Feedback & Suggestions', 'Comentarios y Sugerencias')}
        </h2>
        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
          <span>
            {tri(
              'Si vous avez des suggestions pour améliorer ce site, veuillez écrire à Andres à',
              'If you have any feedback to improve the site, please send an email to Andres at',
              'Si tienes sugerencias para mejorar este sitio, escribe a Andres a'
            )}
          </span>
          <a
            href="mailto:andres@worldbankgroup.org"
            className="inline-flex items-center gap-1 font-semibold text-emerald-800 underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-950"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>andres@worldbankgroup.org</span>
          </a>
          <span>.</span>
        </p>
      </section>

      {/* Disclaimer Card */}
      <section className="space-y-3 rounded-2xl border border-[#DDD8CC] bg-white p-5 shadow-xs sm:p-6">
        <h2 className="font-editorial text-base font-bold text-[#0C291E] sm:text-lg">
          {tri(
            'Statut du prototype & Mentions légales complètes',
            'Prototype Status & Full Legal Disclaimer',
            'Estado del prototipo y Aviso legal completo'
          )}
        </h2>
        <LegalDisclaimerContent />
        <p className="pt-1 text-xs text-slate-500">
          {tri('Dernière mise à jour :', 'Last updated:', 'Última actualización:')}{' '}
          <strong className="font-semibold text-slate-700">{eudrRules.lastUpdated}</strong>
        </p>
      </section>

      {/* Bottom Action Button */}
      <div>
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0C291E] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{tri('← Retour à l’accueil', 'Back to Home', 'Volver al inicio')}</span>
        </button>
      </div>
    </div>
  );
};
