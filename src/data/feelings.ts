/** "How do you feel?" checks, by topic. General tips with no outside source. */
export interface Feeling { feel: string; text: string; say?: string }
export interface FeelCheck { title: string; feelings: Feeling[] }
export const feelChecks: Record<string, FeelCheck[]> = {
  'cat-37': [
    {
      title: "While they're with you",
      feelings: [
        { feel: 'Comfortable', text: 'Good sign. A nice person can still be uninsured, so check the license and insurance anyway.' },
        { feel: 'Rushed', text: 'You never have to decide while they stand there.', say: "I don't sign the same day. Please leave me your written estimate." },
        { feel: 'Confused', text: 'A good contractor will explain it again in plain words.', say: "I don't follow. Can you show me and write it down?" },
        { feel: 'Uneasy', text: "You don't need a reason to end the visit. If you feel unsafe, get out and call 911.", say: "That's all I need today. Thank you for coming." },
      ],
    },
    {
      title: 'After they leave',
      feelings: [
        { feel: 'Good about it', text: 'Still get all three estimates before you choose. Write down what you liked.' },
        { feel: 'Relieved they left', text: 'Pay attention to that. This person could be in your home for weeks. See how the next one feels.' },
        { feel: 'Pressured', text: "Don't call back today. Sleep on it, and talk to someone you trust. If you already signed, read the contract tonight for how to cancel." },
        { feel: 'Still have questions', text: 'Write them down and send them. How they answer tells you a lot.' },
      ],
    },
  ],
}
/** What a good estimate visit looks like, by topic. General tips with no outside source. */
export const goodVisit: Record<string, string[]> = {
  'cat-37': [
    'They ask you a lot of questions before they talk about price.',
    'They take time to get to know you and what you want, and still respect your time. About an hour is plenty for most visits.',
    'For a big job, they take photos and measurements and gather the details before they price it.',
    "They may ask if you have a budget. That's normal. You can ask first: \"What do jobs like this usually cost?\"",
    'They give you a typical price range for jobs like yours, then follow up with a written estimate.',
  ],
}
