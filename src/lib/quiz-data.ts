// Mock AI quiz data generator

export interface MCQQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OpenEndedQuestion {
  id: number;
  question: string;
  answer: string;
  keywords: string[];
}

export function generateMCQQuestions(topic: string, count: number): MCQQuestion[] {
  const bank: MCQQuestion[] = [
    {
      id: 1,
      question: `What is a fundamental concept in ${topic}?`,
      options: [
        `The foundational principle of ${topic}`,
        "An unrelated concept",
        "A peripheral idea",
        "An outdated theory",
      ],
      correctIndex: 0,
      explanation: `The foundational principle is central to understanding ${topic} and forms the basis for all advanced topics in this area.`,
    },
    {
      id: 2,
      question: `Which of the following best describes a key characteristic of ${topic}?`,
      options: [
        "It is static and never changes",
        "It evolves with new research and application",
        "It applies only in theoretical settings",
        "It was developed in the last decade",
      ],
      correctIndex: 1,
      explanation: `Like most fields, ${topic} continuously evolves as new discoveries and applications emerge.`,
    },
    {
      id: 3,
      question: `In the context of ${topic}, what does specialization typically lead to?`,
      options: [
        "Decreased efficiency",
        "Greater expertise and productivity",
        "Higher error rates",
        "Reduced collaboration",
      ],
      correctIndex: 1,
      explanation: `Specialization in ${topic} allows practitioners to develop deep expertise, leading to greater efficiency and productivity.`,
    },
    {
      id: 4,
      question: `Which method is most commonly associated with studying ${topic}?`,
      options: [
        "Random guessing",
        "Systematic observation and analysis",
        "Ignoring data patterns",
        "Single-case studies only",
      ],
      correctIndex: 1,
      explanation: `Systematic observation and analysis is the cornerstone of rigorous study in ${topic}.`,
    },
    {
      id: 5,
      question: `What role does critical thinking play in ${topic}?`,
      options: [
        "No role at all",
        "A minor supplementary role",
        "A central and indispensable role",
        "Only relevant at advanced levels",
      ],
      correctIndex: 2,
      explanation: `Critical thinking is essential in ${topic} to evaluate evidence, challenge assumptions, and draw sound conclusions.`,
    },
    {
      id: 6,
      question: `How does ${topic} typically relate to real-world applications?`,
      options: [
        "It has no practical applications",
        "Its applications are purely theoretical",
        "It drives significant real-world solutions and innovations",
        "Applications are limited to one industry",
      ],
      correctIndex: 2,
      explanation: `${topic} has wide-ranging real-world applications that drive innovation and solve complex problems across industries.`,
    },
    {
      id: 7,
      question: `What is considered a prerequisite for mastering ${topic}?`,
      options: [
        "No prerequisites needed",
        "Basic understanding of related foundational concepts",
        "Expert knowledge in unrelated fields",
        "Years of professional experience only",
      ],
      correctIndex: 1,
      explanation: `A basic understanding of foundational concepts provides the essential scaffolding needed to advance in ${topic}.`,
    },
    {
      id: 8,
      question: `Which of the following is a common challenge when learning ${topic}?`,
      options: [
        "Topics being too simple",
        "Lack of available resources",
        "Bridging theory with practical application",
        "No community of practitioners",
      ],
      correctIndex: 2,
      explanation: `One of the most common challenges in ${topic} is effectively applying theoretical knowledge to real-world situations.`,
    },
    {
      id: 9,
      question: `What does mastery of ${topic} typically enable?`,
      options: [
        "Limited career options",
        "A narrow set of skills",
        "Broad capabilities and cross-domain problem solving",
        "Only academic achievements",
      ],
      correctIndex: 2,
      explanation: `Mastery of ${topic} develops transferable skills that enable cross-domain problem solving and diverse career opportunities.`,
    },
    {
      id: 10,
      question: `Which best describes the community around ${topic}?`,
      options: [
        "Isolated and non-collaborative",
        "Small and declining",
        "Global, diverse, and actively growing",
        "Restricted to a single country",
      ],
      correctIndex: 2,
      explanation: `The ${topic} community is global and continually growing, fostering collaboration, open knowledge sharing, and innovation.`,
    },
    {
      id: 11,
      question: `How important is data in the study of ${topic}?`,
      options: [
        "Data is irrelevant",
        "Data plays a secondary role",
        "Data is fundamental to understanding and advancing ${topic}",
        "Data matters only in experiments",
      ],
      correctIndex: 2,
      explanation: `Data is fundamental to ${topic}, enabling evidence-based conclusions and measurable progress.`,
    },
    {
      id: 12,
      question: `What historical development most shaped modern ${topic}?`,
      options: [
        "The invention of the printing press",
        "Early foundational theories and experiments by pioneering researchers",
        "Social media trends",
        "Political decisions",
      ],
      correctIndex: 1,
      explanation: `The foundational work of early pioneers established the theoretical and experimental basis that modern ${topic} builds upon.`,
    },
    {
      id: 13,
      question: `Which of the following best supports learning ${topic} effectively?`,
      options: [
        "Passive reading only",
        "Active practice and problem solving",
        "Memorizing without understanding",
        "Avoiding difficult topics",
      ],
      correctIndex: 1,
      explanation: `Active practice and problem solving are proven to be the most effective methods for deeply understanding ${topic}.`,
    },
    {
      id: 14,
      question: `In ${topic}, what does peer review primarily ensure?`,
      options: [
        "Speed of publication",
        "Popularity of the work",
        "Accuracy, validity, and quality of findings",
        "Commercial value of research",
      ],
      correctIndex: 2,
      explanation: `Peer review in ${topic} acts as a quality gate, ensuring that published findings are accurate, valid, and methodologically sound.`,
    },
    {
      id: 15,
      question: `What distinguishes an expert in ${topic} from a beginner?`,
      options: [
        "Age and experience only",
        "Access to better tools",
        "Depth of understanding, pattern recognition, and ability to apply knowledge",
        "Having more academic degrees",
      ],
      correctIndex: 2,
      explanation: `Experts in ${topic} differ from beginners through deep conceptual understanding, honed pattern recognition, and the ability to flexibly apply knowledge.`,
    },
    {
      id: 16,
      question: `Which approach is most valuable when exploring new frontiers in ${topic}?`,
      options: [
        "Sticking strictly to conventional methods",
        "Interdisciplinary thinking and creative experimentation",
        "Avoiding risk at all costs",
        "Relying solely on historical precedents",
      ],
      correctIndex: 1,
      explanation: `Breakthroughs in ${topic} often emerge from interdisciplinary thinking and willingness to experiment beyond conventional boundaries.`,
    },
    {
      id: 17,
      question: `What is a common misconception beginners have about ${topic}?`,
      options: [
        "That it requires ongoing learning",
        "That it is entirely memorization-based with no creativity",
        "That collaboration is useful",
        "That practice improves skill",
      ],
      correctIndex: 1,
      explanation: `A common misconception is that ${topic} is purely about memorization, when in reality creativity and analytical thinking are equally important.`,
    },
    {
      id: 18,
      question: `Which skill is most transferable from ${topic} to other domains?`,
      options: [
        "Domain-specific jargon",
        "Analytical and structured problem solving",
        "Knowledge of one specific tool",
        "Familiarity with local regulations",
      ],
      correctIndex: 1,
      explanation: `The analytical and structured problem-solving skills developed through ${topic} are highly transferable to virtually any other domain.`,
    },
    {
      id: 19,
      question: `How does technology influence ${topic} today?`,
      options: [
        "Technology has no impact on ${topic}",
        "Technology slightly speeds up certain tasks",
        "Technology fundamentally transforms how ${topic} is practiced and advanced",
        "Technology only affects the presentation of ${topic}",
      ],
      correctIndex: 2,
      explanation: `Technology is reshaping ${topic} fundamentally — from how research is conducted to how practitioners collaborate and apply knowledge.`,
    },
    {
      id: 20,
      question: `What is the best way to stay current in ${topic}?`,
      options: [
        "Read a textbook once every few years",
        "Follow foundational texts only",
        "Engage with current research, communities, and continuous learning",
        "Rely on colleagues to share updates",
      ],
      correctIndex: 2,
      explanation: `Staying current in ${topic} requires active engagement: reading recent research, participating in communities, and committing to lifelong learning.`,
    },
  ];

  return bank.slice(0, Math.min(count, bank.length));
}

export function generateOpenEndedQuestions(topic: string, count: number): OpenEndedQuestion[] {
  const bank: OpenEndedQuestion[] = [
    {
      id: 1,
      question: `Explain the most important foundational concept in ${topic} and why it matters.`,
      answer: `The most important foundational concept in ${topic} provides the theoretical basis for understanding all more advanced ideas in the field. It matters because without this foundation, practitioners cannot build accurate mental models or apply knowledge effectively.`,
      keywords: ["foundational", "basis", "understanding", "theory", "principle"],
    },
    {
      id: 2,
      question: `Describe a real-world application of ${topic} and its impact.`,
      answer: `${topic} has numerous real-world applications across various industries. These applications typically involve applying core principles to solve practical problems, leading to measurable improvements in efficiency, quality, or outcomes.`,
      keywords: ["application", "real-world", "impact", "industry", "practical"],
    },
    {
      id: 3,
      question: `What are the main challenges faced by practitioners of ${topic}?`,
      answer: `Practitioners of ${topic} face challenges including bridging theoretical knowledge with practical application, keeping pace with rapid advancements, and communicating complex ideas to non-specialists. Resource constraints and data quality issues are also common.`,
      keywords: ["challenges", "practitioners", "theoretical", "practical", "advancement"],
    },
    {
      id: 4,
      question: `How has ${topic} evolved over the past decade?`,
      answer: `Over the past decade, ${topic} has undergone significant transformation driven by technological advances, increased data availability, and growing interdisciplinary collaboration. New methodologies have emerged and the community has expanded globally.`,
      keywords: ["evolution", "transformation", "technology", "methodology", "decade"],
    },
    {
      id: 5,
      question: `Compare two different approaches or methodologies within ${topic}.`,
      answer: `Two major approaches in ${topic} often differ in their fundamental assumptions, methods, and strengths. One approach may prioritize rigor and precision while another emphasizes flexibility and scalability. The best choice depends on the specific problem context.`,
      keywords: ["comparison", "approaches", "methodologies", "strengths", "context"],
    },
    {
      id: 6,
      question: `What ethical considerations are relevant to ${topic}?`,
      answer: `Ethical considerations in ${topic} include ensuring fairness, transparency, and accountability. Practitioners must consider the potential societal impacts of their work, protect stakeholder interests, and adhere to professional standards and regulations.`,
      keywords: ["ethics", "fairness", "transparency", "accountability", "society"],
    },
    {
      id: 7,
      question: `How does interdisciplinary collaboration benefit ${topic}?`,
      answer: `Interdisciplinary collaboration enriches ${topic} by bringing in diverse perspectives, methodologies, and domain knowledge. This cross-pollination often leads to breakthrough innovations and more robust, holistic solutions to complex problems.`,
      keywords: ["interdisciplinary", "collaboration", "diverse", "innovation", "perspectives"],
    },
    {
      id: 8,
      question: `Describe the role of data and evidence in ${topic}.`,
      answer: `Data and evidence are foundational to ${topic}. They enable practitioners to validate hypotheses, measure outcomes, identify patterns, and make informed decisions. Evidence-based practices improve reliability and reduce bias in conclusions.`,
      keywords: ["data", "evidence", "validation", "patterns", "evidence-based"],
    },
    {
      id: 9,
      question: `What skills are most important for someone entering the field of ${topic}?`,
      answer: `Key skills for entering ${topic} include analytical thinking, problem-solving, effective communication, and foundational domain knowledge. Adaptability and continuous learning mindset are equally important given how rapidly the field evolves.`,
      keywords: ["skills", "analytical", "problem-solving", "communication", "learning"],
    },
    {
      id: 10,
      question: `How do you measure success or progress in ${topic}?`,
      answer: `Success in ${topic} is typically measured through clear, quantifiable metrics aligned with specific goals. These may include accuracy metrics, efficiency improvements, user satisfaction scores, or achievement of defined milestones and deliverables.`,
      keywords: ["success", "metrics", "progress", "measurement", "quantifiable"],
    },
    {
      id: 11,
      question: `Explain how ${topic} contributes to innovation.`,
      answer: `${topic} contributes to innovation by providing frameworks, methodologies, and knowledge that enable novel problem solving. It often acts as a catalyst for new products, services, and approaches that were previously impossible or impractical.`,
      keywords: ["innovation", "frameworks", "novel", "catalyst", "solutions"],
    },
    {
      id: 12,
      question: `What future trends do you anticipate in ${topic}?`,
      answer: `Future trends in ${topic} are likely to include increased automation, greater integration with complementary technologies, more personalized approaches, and a stronger emphasis on sustainability and ethical practice. The pace of change is expected to accelerate.`,
      keywords: ["trends", "future", "automation", "integration", "sustainability"],
    },
    {
      id: 13,
      question: `How does ${topic} differ from related fields?`,
      answer: `${topic} is distinguished from related fields by its specific focus, methodologies, and applications. While it shares foundational concepts with adjacent areas, it has developed its own unique body of knowledge, tools, and professional practices.`,
      keywords: ["difference", "related fields", "unique", "focus", "methodology"],
    },
    {
      id: 14,
      question: `What is the significance of peer learning in ${topic}?`,
      answer: `Peer learning in ${topic} accelerates skill development by exposing learners to diverse perspectives and problem-solving approaches. Collaborative study helps identify gaps, reinforces concepts, and builds the communication skills needed for professional practice.`,
      keywords: ["peer learning", "collaboration", "skill development", "perspectives", "reinforcement"],
    },
    {
      id: 15,
      question: `Describe a scenario where knowledge of ${topic} prevented a significant problem.`,
      answer: `A practitioner with deep knowledge of ${topic} can anticipate potential failure modes and apply preventive measures before problems occur. This proactive expertise has historically prevented costly errors, system failures, and missed opportunities across many domains.`,
      keywords: ["prevention", "expertise", "proactive", "failure", "knowledge application"],
    },
  ];

  return bank.slice(0, Math.min(count, bank.length));
}
