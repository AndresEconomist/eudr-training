import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import andresPhoto from '../../assets/andres-f-garcia.jpg';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';

export const AuthorBioView: React.FC = () => {
  const { navigate } = useAppState();
  const { tri } = useI18n();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <button
        type="button"
        onClick={() => navigate('dashboard')}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C8] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#EDEAE2]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>
          {tri('Retour au tableau de bord', 'Back to Dashboard', 'Volver al panel principal')}
        </span>
      </button>

      <article className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white shadow-xs">
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#FBF9F5] shadow-xs">
              <img
                src={andresPhoto}
                alt="Andres F. Garcia"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="space-y-4 md:col-span-7">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
                {tri(
                  'Auteur & Conception pédagogique',
                  'Author & Curriculum Lead',
                  'Autor y Dirección Pedagógica'
                )}
              </div>
              <h1 className="font-editorial mt-1 text-3xl font-bold text-[#0C291E]">
                Andres F. Garcia
              </h1>
              <p className="mt-1 text-sm font-semibold text-emerald-900">
                {tri(
                  'Économiste principal · Groupe de la Banque mondiale',
                  'Senior Economist · World Bank Group',
                  'Economista Sénior · Grupo Banco Mundial'
                )}
              </p>
            </div>

            <div className="space-y-3 text-[15px] leading-relaxed text-slate-700">
              <p>
                {tri(
                  'Andres F. Garcia est un économiste principal germano-colombien à la Banque mondiale, spécialisé dans les chaînes de valeur, la croissance du secteur privé et les partenariats public-privé pour le développement. Depuis plus de 15 ans dans le développement international, il dirige des programmes opérationnels et des travaux de conseil stratégique en Afrique, en Asie, en Amérique latine, dans le Pacifique et dans les contextes fragiles.',
                  'Andres F. Garcia is a German-Colombian Senior Economist at the World Bank specializing in value chains, private sector growth, and public-private development partnerships. Over more than 15 years in international development, he has led operational programs and policy advisory work across Africa, Asia, Latin America, the Pacific, and fragile contexts.',
                  'Andres F. Garcia es un economista sénior germano-colombiano en el Banco Mundial, especializado en cadenas de valor, crecimiento del sector privado y alianzas público-privadas para el desarrollo. Con más de 15 años de trayectoria en desarrollo internacional, ha liderado programas operativos y asesoría de políticas en África, Asia, América Latina, el Pacífico y contextos frágiles.'
                )}
              </p>
              <p>
                {tri(
                  'Ses travaux couvrent la transformation économique, les chaînes de valeur, l’innovation, la numérisation et le commerce durable — notamment l’accompagnement des économies d’Afrique centrale et d’Afrique de l’Ouest dans leur préparation au Règlement européen contre la déforestation (RDUE). Il est titulaire d’un doctorat (PhD) en économie agricole de l’Université Purdue, d’un master (MSc) en gestion hôtelière et touristique de l’Université Purdue et d’une licence (BSc) en développement environnemental et agriculture de l’Université Zamorano.',
                  'His work spans economic transformation, value chains, innovation, digitalization, and sustainable trade—including supporting Central and West African economies on readiness for the European Union Deforestation Regulation. He holds a PhD in Agricultural Economics from Purdue University, a MSc in Hospitality and Tourism Management from Purdue University, and a BSc in Environmental Development and Agriculture from Zamorano University.',
                  'Su labor abarca la transformación económica, las cadenas de valor, la innovación, la digitalización y el comercio sostenible, incluido el apoyo a las economías de África Central y Occidental para su preparación ante el Reglamento de la Unión Europea sobre la deforestación (EUDR). Posee un doctorado (PhD) en Economía Agrícola por la Universidad de Purdue, un máster (MSc) en Gestión Hotelera y Turística por la Universidad de Purdue y una licenciatura (BSc) en Desarrollo Ambiental y Agricultura por la Universidad Zamorano.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">
              <a
                href="https://www.worldbank.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8D3C8] bg-white px-4 py-2 text-xs font-semibold text-[#0C291E] hover:bg-[#EDEAE2]"
              >
                <span>
                  {tri('Groupe de la Banque mondiale', 'World Bank Group', 'Grupo Banco Mundial')}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://www.worldbank.org/en/programs/umbrella-facility-for-trade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8D3C8] bg-white px-4 py-2 text-xs font-semibold text-[#0C291E] hover:bg-[#EDEAE2]"
              >
                <span>Umbrella Facility for Trade</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
