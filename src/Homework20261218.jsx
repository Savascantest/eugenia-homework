import React from 'react';
import { LessonHomeworkLayout } from './Homework20261201';

const mc = (id, q, a, opt, explanation = '') => ({ id, q, a, opt, explanation });
const gap = (id, q, a, explanation = '') => ({ id, q, a, type: 'gap', explanation });

const data = {
  id: '20261218_healthy_working_review_22',
  date: '18 December 2026',
  title: 'Healthy Working Review: Hazards & Clear Conversations',
  review: [
    'Consolidate health, first-aid and workplace-hazard language from the lesson.',
    'Use very, really, extremely, quite and pretty to describe how strong a problem or feeling is.',
    'Practise short, clear English conversations with colleagues about everyday work and safety.',
    'Keep the workload light: choose an optional writing task if you have time.'
  ],
  grammar: [
    {
      title: '1. Intensifiers for clear descriptions',
      rule: 'Put very, really, extremely, quite or pretty before an adjective: really tired, extremely dangerous, quite busy.',
      explanation: 'These words show how strong a description is. Extremely is very strong. Quite and pretty often make an adjective a little stronger. Put the intensifier before the adjective, not after it.',
      use: 'Use them when you explain a health problem, a safety risk or how you feel at work and in daily life.',
      examples: ['The floor is extremely slippery after the rain.', 'I am really tired, so I need a short break.', 'The stable is quite busy this morning.', 'This helmet is pretty comfortable.'],
      checks: [
        mc('g1', 'Choose the strongest warning for a wet floor.', 'The floor is extremely slippery.', ['The floor is quite slippery.', 'The floor is extremely slippery.', 'The floor is pretty slippery.'], 'Extremely gives the strongest emphasis here.'),
        mc('g2', 'Which message is correct?', 'I am really tired after the long shift.', ['I am tired really after the long shift.', 'I am really tired after the long shift.', 'I really am tired after the long shift.'], 'Put really before the adjective tired.')
      ]
    },
    {
      title: '2. Speaking about health and first aid',
      rule: 'Use have + a/an for many symptoms: have a headache or have a backache. Use feel sick for how you feel now.',
      explanation: 'Have is followed by the symptom noun. Feel sick describes your present condition. Use short, direct sentences when you need help or need to explain a problem.',
      use: 'Use this language with a colleague, manager, friend or first-aid helper when you describe a simple health problem.',
      examples: ['I have a backache after moving the bags.', 'She feels sick, so she is going home.', 'He has a small cut and needs first aid.', 'I have a headache, but I can finish this message first.'],
      checks: [
        mc('g3', 'After lifting a heavy box, what can you say?', 'I have a backache.', ['I am a backache.', 'I feel a backache.', 'I have a backache.'], 'Use have + a backache for this symptom.'),
        mc('g4', 'You do not feel well right now. Choose the natural sentence.', 'I feel sick.', ['I have sick.', 'I feel sick.', 'I am feel sick.'], 'Feel sick describes how you feel now.')
      ]
    },
    {
      title: '3. Simple workplace conversations',
      rule: 'Use short questions and clear replies to check safety, ask for help and share simple information.',
      explanation: 'A useful conversation does not need difficult language. Ask one clear question, listen to the reply and give the next step. Can is useful for a polite request; should is useful for simple advice.',
      use: 'Use this pattern with colleagues when you start work, notice a problem, need help or want to check that everyone understands.',
      examples: ['Can you help me with this box, please?', 'The path is slippery. We should put up a warning sign.', 'Are you okay? — Yes, thanks. I just need some water.', 'Where is the first-aid kit? — It is next to the office door.'],
      checks: [
        mc('g5', 'A colleague is carrying a box alone. What is the most helpful response?', 'Can I help you with that?', ['You extremely carry it.', 'Can I help you with that?', 'You have to tired.'], 'Can I help you with that? is a clear, polite offer.'),
        mc('g6', 'The path is wet. What is good advice?', 'We should put up a warning sign.', ['We should put up a warning sign.', 'We should to warning sign.', 'We put should a warning sign.'], 'Use should + base verb for advice.')
      ]
    }
  ],
  vocabulary: [
    ['hazard', 'something that may cause danger or harm'], ['slippery', 'easy to slide on'], ['protective equipment', 'clothes or tools that keep a person safe'], ['first aid', 'basic help after an injury or illness'], ['backache', 'pain in your back'], ['headache', 'pain in your head'], ['feel sick', 'feel unwell'], ['report', 'tell the right person about a problem'], ['warning sign', 'a sign that tells people about danger'], ['take a break', 'stop working for a short time'], ['safe', 'not likely to cause harm'], ['dangerous', 'able to cause harm']
  ],
  groups: [
    { title: 'Choice: choose the best answer', questions: [
      mc('p1', 'The floor is wet, so it is a safety ___.', 'hazard', ['hazard', 'headache', 'break'], 'A hazard is something that can cause harm.'),
      mc('p2', 'A worker has a small cut. What is useful first?', 'first aid', ['a warning sign', 'first aid', 'a long meeting'], 'First aid is basic help after a small injury.'),
      mc('p3', 'The path is very wet. It is ___.', 'slippery', ['healthy', 'slippery', 'financial'], 'Slippery means easy to slide on.'),
      mc('p4', '“Can you help me with this box?” is a:', 'polite request', ['health problem', 'polite request', 'dangerous machine'] )
    ]},
    { title: 'Fill in the blank: write one word or phrase', questions: [
      gap('p5', 'After working outside in the cold, I have a ___.', 'headache', 'Use have + a symptom.'),
      gap('p6', 'Please ___ the wet floor to the manager.', 'report', 'Report means tell the right person about a problem.'),
      gap('p7', 'Workers should wear protective ___.', 'equipment', 'Protective equipment helps keep workers safe.'),
      gap('p8', 'The horse is really large, so this job can be ___.', 'dangerous', 'Really + adjective makes the description stronger.')
    ]},
    { title: 'Written blank: complete the short message', questions: [
      gap('p9', 'Message: “I feel ___, so I need a short break.”', 'sick', 'Feel sick describes how you feel now.'),
      gap('p10', 'Message: “The stairs are extremely ___ after the rain.”', 'slippery', 'Extremely goes before the adjective.'),
      gap('p11', 'Message: “Could you get the first-aid ___, please?”', 'kit'),
      gap('p12', 'Message: “We should put up a warning ___.”', 'sign')
    ]},
    { title: 'Choose the correct sentence', questions: [
      mc('p13', 'Which message is correct?', 'I have a backache, so I need help with the bags.', ['I am a backache, so I need help with the bags.', 'I have a backache, so I need help with the bags.', 'I have backache, so I need help with the bags.'], 'Use have a backache.'),
      mc('p14', 'Which message is correct?', 'This machine is extremely noisy today.', ['This machine is noisy extremely today.', 'This machine extremely is noisy today.', 'This machine is extremely noisy today.'], 'Put extremely before the adjective noisy.'),
      mc('p15', 'Which offer is correct?', 'Can I help you with that?', ['Can I to help you with that?', 'Can I help you with that?', 'Can I helping you with that?'], 'Can is followed by the base verb.'),
      mc('p16', 'Which advice is correct?', 'We should take a break now.', ['We should to take a break now.', 'We should taking a break now.', 'We should take a break now.'], 'Should is followed by the base verb.')
    ]}
  ],
  readings: [
    { title: 'Reading 1: A Safe Morning at the Stable', text: 'Nina starts work at the stable before eight o’clock. After heavy rain, the path near the horse boxes is extremely slippery. She puts up a warning sign and reports the problem to her manager. A colleague brings salt for the path, and together they make the area safer.\n\nLater, Nina has a small backache after moving feed bags. She does not work alone with the heavy bags. Instead, she asks, “Can you help me with these, please?” Her colleague says yes. Nina takes a short break, drinks water and feels better. She knows that simple conversations can prevent bigger problems.', questions: [
      mc('r1', 'Why does Nina put up a warning sign?', 'The path is slippery.', ['The horses are hungry.', 'The path is slippery.', 'She has a headache.']),
      mc('r2', 'What does Nina do with the heavy bags?', 'She asks a colleague for help.', ['She carries them alone.', 'She asks a colleague for help.', 'She reports a disease.']),
      gap('r3', 'Write the word for “easy to slide on”: ___.', 'slippery')
    ]},
    { title: 'Reading 2: A Short Check-in at Work', text: 'Omar works in a small laundry. At the beginning of the shift, he checks that the protective equipment is in the right place. One machine is making a really loud sound, so he tells his supervisor. The supervisor says, “Thank you for reporting it. Please do not use that machine until we check it.”\n\nAt lunch, Omar notices that his new colleague looks quite tired. He asks, “Are you okay?” She says she has a headache but does not need to go home. Omar shows her where the first-aid kit and drinking water are. The conversation is short, but it helps her feel supported.', questions: [
      mc('r4', 'Why does Omar tell his supervisor about the machine?', 'It is making a loud sound.', ['It is making a loud sound.', 'It is full of water.', 'It is new.']),
      mc('r5', 'What does Omar show his colleague?', 'the first-aid kit and drinking water', ['a new machine', 'the first-aid kit and drinking water', 'a warning sign']),
      gap('r6', 'Write the word meaning “tell the right person about a problem”: ___.', 'report')
    ]}
  ],
  listening: {
    title: 'A morning briefing',
    url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a2/a-morning-briefing',
    instructions: 'Listen to this specific A2 workplace briefing. First identify the main task; then listen again for practical instructions and useful short phrases for speaking with colleagues.',
    questions: [
      mc('l1', 'Before a second listen, what is most useful to note?', 'the main task and key details', ['every unknown word', 'the main task and key details', 'only grammar names']),
      mc('l2', 'If you do not understand one word, what is a useful next step?', 'Listen for the rest of the message and the main idea.', ['Stop after the word.', 'Listen for the rest of the message and the main idea.', 'Guess every detail.'])
    ]
  },
  writing: [
    'Optional: Write 70–90 words to a colleague about a small safety problem at work. Describe the hazard, say what you did, and make one polite request.',
    'Optional: Write a short check-in message to a colleague who feels sick. Include one symptom, one helpful action and one intensifier.',
    'Optional: Write a simple workplace dialogue of six to eight lines. One person notices a problem; the other person offers help and gives clear advice.'
  ],
  quiz: [
    mc('q1', 'The wet path is a safety ___.', 'hazard', ['hazard', 'headache', 'break', 'report']),
    mc('q2', 'After lifting bags, I have a ___.', 'backache', ['warning sign', 'backache', 'equipment', 'hazard']),
    mc('q3', 'A floor that is easy to slide on is:', 'slippery', ['safe', 'healthy', 'slippery', 'busy']),
    mc('q4', 'A very strong warning is: “This machine is ___ dangerous.”', 'extremely', ['quite', 'pretty', 'really', 'extremely']),
    mc('q5', 'Choose the natural message for a health problem.', 'I feel sick today.', ['I feel sick today.', 'I have sick today.', 'I am feel sick today.', 'I sick today.']),
    mc('q6', 'Please ___ the broken light to the manager.', 'report', ['take', 'report', 'feel', 'wear']),
    mc('q7', 'Workers wear gloves and helmets as protective ___.', 'equipment', ['sign', 'first aid', 'equipment', 'water']),
    mc('q8', 'Which offer is polite and correct?', 'Can I help you with that?', ['Can I to help you with that?', 'Can I helping you with that?', 'Can I help you with that?', 'Can help I you with that?']),
    mc('q9', 'A small cut may need:', 'first aid', ['first aid', 'a hazard', 'a break', 'a report']),
    mc('q10', 'The room is ___ cold today.', 'really', ['coldly', 'really', 'cold really', 'really is cold']),
    mc('q11', 'If you need a short rest, you should:', 'take a break', ['wear equipment', 'report a break', 'take a break', 'feel a break']),
    mc('q12', 'Which advice is correct?', 'We should put up a warning sign.', ['We should to put up a warning sign.', 'We should putting up a warning sign.', 'We put should a warning sign.', 'We should put up a warning sign.']),
    mc('q13', 'A person who is not ill or injured is:', 'safe', ['safe', 'slippery', 'sick', 'loud']),
    mc('q14', 'Which sentence is correct?', 'She has a headache.', ['She headache.', 'She has a headache.', 'She is a headache.', 'She feels a headache.']),
    mc('q15', 'The manager says the machine is not safe, so workers should:', 'not use it', ['report it tomorrow', 'take it home', 'not use it', 'use it quickly']),
    mc('q16', 'A clear first question to a tired colleague is:', 'Are you okay?', ['You are okay?', 'Okay are you?', 'You okay are?', 'Are you okay?']),
    mc('q17', 'A warning sign can help people:', 'avoid danger', ['avoid danger', 'be sick', 'feel a backache', 'move equipment']),
    mc('q18', 'Quite tired means:', 'a little tired', ['extremely tired', 'a little tired', 'not tired', 'dangerous']),
    mc('q19', 'In Reading 1, why does Nina ask for help?', 'The bags are heavy.', ['The path is dry.', 'The bags are heavy.', 'She needs a warning sign.', 'The stable is closed.']),
    mc('q20', 'First, listen for:', 'the main idea', ['every word', 'a grammar label', 'every number', 'the main idea'])
  ]
};

export default function Homework20261218(props) { return <LessonHomeworkLayout data={data} {...props} />; }
