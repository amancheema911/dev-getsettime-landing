import Heading from "../component/Heading";
import { type ReactNode, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const createIcon = (children: ReactNode) =>
  function Icon({ className, ...props }: IconProps) {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {children}
      </svg>
    );
  };

const User = createIcon(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
const Mail = createIcon(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>);
const Phone = createIcon(<path d="M6.6 3.8 9 8l-2 2c1.4 3 3.8 5.4 6.8 6.8l2-2 4.2 2.4v2.6c0 .7-.5 1.2-1.2 1.2C10 20.5 3.5 14 3 5.2 3 4.5 3.5 4 4.2 4Z" />);
const MessageSquare = createIcon(<><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" /></>);
const Upload = createIcon(<><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></>);
const Plus = createIcon(<path d="M12 5v14M5 12h14" />);
const X = createIcon(<path d="m6 6 12 12M18 6 6 18" />);
const ChevronDown = createIcon(<path d="m6 9 6 6 6-6" />);
const Check = createIcon(<path d="m5 12 4 4L19 6" />);
const ArrowRight = createIcon(<path d="M5 12h14m-6-6 6 6-6 6" />);
const SlidersHorizontal = createIcon(<><path d="M4 7h10m4 0h2M4 17h2m4 0h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></>);
const FileText = createIcon(<><path d="M6 2h8l4 4v16H6Z" /><path d="M14 2v5h5M9 13h6M9 17h6" /></>);
const Hash = createIcon(<path d="M10 3 8 21m8-18-2 18M4 9h16M3 15h16" />);
const ListFilter = createIcon(<path d="M4 6h16M7 12h10M10 18h4" />);
const Paperclip = createIcon(<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L14 3a3.5 3.5 0 0 1 5 5l-9.5 9.5a2 2 0 0 1-3-3L15 6" />);

const STANDARD_FIELDS = [
  {
    id: "name",
    shortLabel: "Name",
    label: "Full Name",
    required: true,
    icon: User,
    placeholder: "Jane Cooper",
  },
  {
    id: "email",
    shortLabel: "Email",
    label: "Work Email",
    required: true,
    icon: Mail,
    placeholder: "jane@company.com",
  },
  {
    id: "phone",
    shortLabel: "Phone",
    label: "Phone Number",
    required: false,
    icon: Phone,
    placeholder: "+1 (555) 234-5678",
  },
  {
    id: "notes",
    shortLabel: "Notes",
    label: "Additional Description",
    required: false,
    icon: MessageSquare,
    placeholder: "Tell us about your goals or questions...",
  },
  {
    id: "fileUpload",
    shortLabel: "File Upload",
    label: "Reference Attachment",
    required: false,
    icon: Upload,
    placeholder: "Drop PDF, PNG, or brief (max 10MB)",
  },
] as const;

const CUSTOM_TYPE_OPTIONS = [
  { value: "text", label: "Text", icon: FileText },
  { value: "select", label: "Select", icon: ListFilter },
  { value: "id", label: "ID", icon: Hash },
] as const;

type FeatureIconName = "sliders" | "list-filter" | "file-text";

const FEATURE_ICONS: Record<FeatureIconName, typeof SlidersHorizontal> = {
  sliders: SlidersHorizontal,
  "list-filter": ListFilter,
  "file-text": FileText,
};

const INTAKE_FEATURES: {
  title: string;
  description: string;
  icon: FeatureIconName;
  iconWrap: string;
}[] = [
  {
    title: "Create Custom Forms",
    description: "Choose the information to collect for each appointment type, rather than using the same form for every service.",
    icon: "sliders",
    iconWrap: "bg-violet-100 text-slate-800",
  },
  {
    title: "Add Custom Booking Questions",
    description: "Toggle built-in fields or add custom questions to ask about the service required, appointment preferences, or other details.",
    icon: "list-filter",
    iconWrap: "bg-emerald-100 text-slate-800",
  },
  {
    title: "Make Forms Easy to Complete on Mobile",
    description: "Let customers enter their details as part of the booking process from their phone.",
    icon: "file-text",
    iconWrap: "bg-indigo-100 text-slate-800",
  },
];

export default function IntakeForm() {
  // Active standard intake fields
  const enabledFields = {
    name: true,
    email: true,
    phone: false,
    notes: true,
    fileUpload: false,
  };

  // Active custom fields
  const customFields = [
    { id: "cf-2", name: "Service Type", type: "select" },
  ];

  const activeStandardList = STANDARD_FIELDS.filter((f) => enabledFields[f.id]);
  const totalActiveFields = activeStandardList.length + customFields.length;

  return (
    <section className="w-full bg-slate-50 py-14 sm:py-20 relative">
        <div className="absolute bottom-10 right-4 sm:bottom-16 sm:right-6 md:bottom-20 md:right-10 hidden sm:block w-40 h-40 sm:w-56 sm:h-56 md:w-80 md:h-80 bg-emerald-500/20 rounded-full blur-3xl animate-float" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Column */}
            <div className="relative">            
                <Heading
                    badge="Custom Intake &amp; Routing"
                    title="Collect the Details You Need Before the Appointment"
                    description="Ask practical questions during booking so your team knows what the customer is looking for and routes him to the right specialist."
                />            
                <div className="mt-7 space-y-3.5">
                    {INTAKE_FEATURES.map((feature) => {
                        const Icon = FEATURE_ICONS[feature.icon];
                        return (
                          <div key={feature.title} className="relative z-[1] flex gap-4 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-100 sm:gap-5 sm:p-4">
                            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${feature. iconWrap}`}>
                              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                            </div>
                            <div className="min-w-0">
                              <h5 className="text-md font-semibold text-slate-900">{feature.title}</h5>
                              <p>{feature.description}</p>
                            </div>
                          </div>
                        );
                    })}
                </div>            
            </div>

            {/* Right Column */}
            <div className="relative">
                <div className="relative">             
                  {/* Layered Illustration Stage */}
                  <div className="relative z-10 min-h-[520px] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                      {/* CENTRAL HERO BLOCK: Main Customer Booking Form Card */}
                      <div className="col-span-1 w-full z-20 rounded-2xl bg-white/98 border border-white shadow-xl overflow-hidden">
                        {/* Sleek #1d1f2b Dark Header Bar */}
                        <div className="bg-[#1d1f2b] px-5 py-4 text-white flex items-center justify-between gap-2">
                            <div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold tracking-tight text-white">
                                Book Your Session
                                </span>
                                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 text-indigo-200 border border-white/10">
                                {totalActiveFields} fields
                                </span>
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">
                                Complete intake details to unlock times
                            </div>
                            </div>                    
                        </div>

                        {/* Dynamic Form Fields Body */}
                        <div className="p-5">
                            <div className="space-y-3">
                            {activeStandardList.map((field) => {
                                const Icon = field.icon;
                                const isUpload = field.id === "fileUpload";
                                const isNotes = field.id === "notes";

                                return (
                                    <div
                                    key={field.id}
                                    >
                                    <div className="flex items-center justify-between mb-1">
                                        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                                        <span>{field.label}</span>
                                        {field.required && (
                                            <span className="text-indigo-600">*</span>
                                        )}
                                        </label>
                                    </div>

                                    {isUpload ? (
                                        <div className="rounded-xl border border-dashed border-indigo-600/55 bg-indigo-50/50 px-3 py-2.5 flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <div className="w-6 h-6 rounded-lg bg-white text-indigo-600 flex items-center justify-center shadow-2xs shrink-0">
                                            <Paperclip className="w-3.5 h-3.5" />
                                            </div>
                                            <span className="text-xs text-slate-600 truncate">
                                            {field.placeholder}
                                            </span>
                                        </div>
                                        <span className="text-xs font-semibold text-indigo-600 bg-white px-2 py-0.5 rounded-md border border-indigo-200/70 shrink-0">
                                            Upload
                                        </span>
                                        </div>
                                    ) : (
                                        <div
                                        className={`rounded-xl border border-slate-200/90 bg-slate-50/70 px-3 ${
                                            isNotes ? "py-2.5" : "py-2"
                                        } flex items-center gap-2.5`}
                                        >
                                        <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                        <span className="text-xs text-slate-400 truncate">
                                            {field.placeholder}
                                        </span>
                                        </div>
                                    )}
                                    </div>
                                );
                                })}

                                {customFields.map((cf) => {
                                return (
                                    <div key={cf.id}>
                                      <div className="flex items-center justify-between mb-1">
                                          <span className="text-xs font-semibold text-slate-700 truncate">
                                          {cf.name}
                                          </span>
                                          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50/50 px-1.5 py-0.2 rounded">
                                          Custom
                                          </span>
                                      </div>

                                      <div className="rounded-xl border border-indigo-200/85 bg-indigo-50/50 px-3 py-2 flex items-center justify-between gap-2">
                                          <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="text-xs text-slate-500 truncate">
                                                {cf.type === "select"
                                                ? `Choose ${cf.name.toLowerCase()}...`
                                                : `Enter ${cf.name.toLowerCase()}...`}
                                            </span>
                                          </div>
                                          {cf.type === "select" && (
                                          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                          )}
                                      </div>
                                    </div>
                                );
                                })}                      
                            </div>

                            {/* Vibrant Gradient CTA Button */}
                            <div className="mt-5">
                            <span className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:opacity-95 text-white text-sm font-semibold shadow-lg flex items-center justify-center gap-1.5 transition-all">
                                <span>Continue</span>
                                <ArrowRight className="w-4 h-4" />
                            </span>                      
                            </div>
                        </div>
                      </div>

                      <div className="col-span-1 relative space-y-4">
                        {/* FLOATING BLOCK 2 (Bottom-Left Overlap): 'Custom Field Builder' Floating Card */}
                        <div className="w-full z-30 mt-4 sm:mt-0 rotate-[0.75deg] hover:rotate-0 hover:-translate-y-0.5 transition-transform duration-300">
                          <div className="rounded-2xl bg-white/95 border border-slate-200/90 p-3.5 shadow-lg">
                              <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                                  <Plus className="w-3.5 h-3.5 text-indigo-600" />
                                  Custom Field Builder
                              </span>
                              <span className="text-xs font-medium text-slate-400">
                                  Live sync
                              </span>
                              </div>

                              {/* Inline Input + Add Button */}
                              <div className="space-y-2">
                              <div className="flex items-center gap-1.5">
                                  <div className="w-full min-w-0 px-2.5 py-1.5 rounded-xl border border-slate-200/90 bg-slate-50/70 text-[12px] text-slate-800 placeholder:text-slate-400">
                                  <span className="text-xs text-slate-500 placeholder:text-slate-400">
                                      e.g. Company Size
                                  </span>
                                  </div>
                                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:opacity-95 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer">
                                  <Plus className="w-3 h-3" />
                                  <span>Add</span>
                                  </span>
                              </div>

                              {/* Compact Custom Type Pill Selector: Text, Select, ID */}
                              <div className="flex items-center gap-1">
                                  {CUSTOM_TYPE_OPTIONS.map((opt) => {
                                  const OptIcon = opt.icon;
                                  return (
                                      <span
                                      key={opt.value}
                                      className={`flex-1 inline-flex items-center justify-center gap-1 py-1 px-2 rounded-lg text-[10.5px] font-semibold border transition-all cursor-pointer ${
                                          "bg-indigo-50/50 border-indigo-200 text-indigo-600"
                                      }`}
                                      >
                                      <OptIcon className="w-3 h-3" />
                                      <span>{opt.label}</span>
                                      </span>
                                  );
                                  })}
                              </div>
                              </div>

                              {/* Removable Custom Field Chips */}
                              {customFields.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2.5 border-t border-slate-100">
                                  {customFields.map((cf) => (
                                      <span key={cf.id} className="inline-flex items-center gap-1 pl-2 pr-1 py-0.5 rounded-lg bg-indigo-50/50 border border-indigo-200/75 text-xs font-semibold text-indigo-600">
                                      <span className="truncate max-w-24">{cf.name}</span>
                                      <span className="p-0.5 rounded-md hover:bg-indigo-200/60 text-indigo-500 hover:text-indigo-800 transition-colors cursor-pointer">
                                          <X className="w-2.5 h-2.5" />
                                      </span>
                                      </span>
                                  ))}
                              </div>
                              )}
                          </div>
                        </div> 
                        {/* FLOATING BLOCK 1 (Top-Left Overlap): 'Intake Toggles' Frosted Glass Pill Card */}
                        <div className="w-full z-30 mb-4 sm:mb-0 -rotate-1 hover:rotate-0 hover:-translate-y-0.5 transition-transform duration-300">
                        <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white p-3.5 shadow-lg">
                            <div className="flex items-center justify-between mb-2.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                                <SlidersHorizontal className="w-3 h-3 text-[#5B5DFE]" />
                                Intake Toggles
                            </span>
                            <span className="text-[10px] font-semibold text-[#5B5DFE] bg-[#EEF0FF] px-1.5 py-0.5 rounded-md">
                                {activeStandardList.length}/{STANDARD_FIELDS.length}
                            </span>
                            </div>

                            <div className="space-y-1.5">
                            {STANDARD_FIELDS.map((field) => {
                                const Icon = field.icon;
                                const isOn = enabledFields[field.id];
                                return (
                                <span key={field.id} className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                                    isOn
                                        ? "bg-[#EEF0FF]/65 border-indigo-200/85 text-slate-900"
                                        : "bg-slate-50/80 border-slate-200/60 text-slate-400 hover:text-slate-600"
                                    }`}
                                >
                                    <span className="flex items-center gap-2 text-[12px] font-semibold">
                                    <Icon className={`w-3.5 h-3.5 ${ isOn ? "text-[#5B5DFE]" : "text-slate-400" }`}/>
                                    <span>{field.shortLabel}</span>
                                    </span>

                                    {/* Compact Pill Switch */}
                                    <span className={`relative inline-flex h-4 w-7 shrink-0 rounded-full p-0.5 transition-colors duration-200 ${ isOn ? "bg-[#5B5DFE]" : "bg-slate-200" }`}>
                                    <span className={`h-3 w-3 rounded-full bg-white shadow-2xs transition-transform duration-200 ${ isOn ? "translate-x-3" : "translate-x-0" }`}/>
                                    </span>
                                </span>
                                );
                            })}
                            </div>
                        </div>
                        </div> 
                      </div>              
                  </div>
                </div>
            </div>
            </div>
        </div>
    </section>
  );
}