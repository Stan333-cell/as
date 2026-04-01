import * as Accordion from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'How long does a full detail take?',
    answer: 'A complete paint correction and ceramic coating can take 12-16 hours depending on the condition. I don\'t rush. Quality takes time, and your car deserves every minute of it.',
  },
  {
    question: 'Do you really come to me?',
    answer: 'Yes. Mobile means mobile. I bring everything I need—power, water, equipment. You provide the location, I provide the transformation.',
  },
  {
    question: 'What\'s the difference between a wash and a detail?',
    answer: 'A wash is surface-level. A detail is surgical. We\'re talking decontamination, correction, protection—processes that restore and preserve your paint for years, not days.',
  },
  {
    question: 'How do I book?',
    answer: 'Hit the contact button, tell me about your car and what you\'re looking for. I'll give you an honest assessment and a timeline. No sales pitch, just straight talk.',
  },
  {
    question: 'Do you work on all types of vehicles?',
    answer: 'Cars, trucks, SUVs—if it has paint, I can make it perfect. Exotics, dailies, classics—every vehicle gets the same obsessive approach.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-obsidian py-[clamp(5rem,10vw,10rem)]">
      <div className="max-w-[1000px] mx-auto px-8">
        <div className="mb-16">
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
          <h2 className="font-display text-7xl tracking-wide">QUESTIONS</h2>
        </div>

        <Accordion.Root type="single" collapsible className="space-y-0">
          {faqs.map((faq, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              className="border-b border-chrome/15"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group w-full py-8 flex items-center justify-between text-left hover:text-brand-amber transition-colors">
                  <span className="font-display text-2xl tracking-wide">{faq.question}</span>
                  <Plus className="w-6 h-6 text-brand-amber transition-transform group-data-[state=open]:rotate-45" strokeWidth={1.5} />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <motion.div
                  className="pb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-dusk leading-relaxed">{faq.answer}</p>
                </motion.div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
