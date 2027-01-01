"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
 {
  question: "How is my medical data protected?",
  answer:
   "CareFlow AI encrypts records in transit and at rest, isolates patient and provider accounts with role-based access control, and never sells or shares your health records with advertisers.",
 },
 {
  question: "How accurate is the AI report analysis?",
  answer:
   "Our OCR and language-model pipeline extracts key lab metrics and converts them into plain-language summaries. It is strictly an informational tool and does not replace professional medical advice, diagnosis, or emergency care.",
 },
 {
  question: "Can it help me find PM-JAY hospitals?",
  answer:
   "Yes. The Insurance Navigator helps you explore PM-JAY and state scheme information alongside empaneled hospital options based on the procedures you need.",
 },
 {
  question: "What types of lab reports can I upload?",
  answer:
   "You can upload blood tests (CBC, lipid profiles, thyroid panels), imaging summaries, prescriptions, and hospital discharge notes in PDF, JPG, or PNG format.",
 },
 {
  question: "What cookies and browser storage does CareFlow use?",
  answer:
   "Only essential cookies and local storage are used by default for authentication, language preference, theme settings, and accessibility controls. You can review every item on our Cookie & Storage Policy page.",
 },
 {
  question: "Can I export or delete my account data?",
  answer:
   "Yes. You remain the owner of your records and can manage or request deletion of your account data at any time. See our Privacy Policy for full details.",
 },
]

export function FAQAccordion() {
 const [openIndex, setOpenIndex] = useState<number | null>(0)

 return (
  <div className="max-w-3xl mx-auto space-y-3">
   {faqs.map((faq, index) => {
    const isOpen = openIndex === index
    return (
     <div
      key={index}
      className={cn(
       "border rounded-2xl overflow-hidden transition-colors duration-200",
       isOpen
        ? "bg-white dark:bg-zinc-900 border-neutral-300 dark:border-zinc-700 shadow-sm"
        : "bg-white/70 dark:bg-zinc-950 border-neutral-200 dark:border-zinc-800/80 hover:border-neutral-300 dark:hover:border-zinc-700"
      )}
     >
      <button
       onClick={() => setOpenIndex(isOpen ? null : index)}
       className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none"
       aria-expanded={isOpen}
      >
       <span className="font-semibold text-foreground">{faq.question}</span>
       <ChevronDown
        className={cn(
         "h-5 w-5 text-neutral-500 dark:text-zinc-400 shrink-0 transition-transform duration-200",
         isOpen ? "rotate-180" : ""
        )}
       />
      </button>
      <div
       className={cn(
        "px-6 overflow-hidden transition-all duration-200 ease-in-out",
        isOpen ? "max-h-56 pb-5 opacity-100" : "max-h-0 opacity-0"
       )}
      >
       <p className="text-neutral-600 dark:text-zinc-400 text-sm leading-relaxed">{faq.answer}</p>
      </div>
     </div>
    )
   })}
  </div>
 )
}
