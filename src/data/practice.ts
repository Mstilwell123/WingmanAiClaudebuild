/** Practice situations by topic. Each answer repeats what that topic's page already teaches.
 *  Keep out dollar limits and deadlines that differ by state: those belong in the state rules. */
export interface Drill { q: string; a: string }
export const drills: Record<string, [Drill, Drill]> = {
  'cat-19': [
    { q: 'A man says he\'s from the IRS. Pay by gift card in one hour or you\'ll be arrested.', a: 'Hang up. The IRS doesn\'t take gift cards, and it writes to you first about unpaid taxes. Check your account at irs.gov, and type the address yourself.' },
    { q: 'Your caller ID says "IRS". Does that prove it\'s real?', a: 'No. Caller ID can be faked. Hang up, and don\'t call back the number they gave you.' },
  ],
  'cat-20': [
    { q: '"This is the power company. Pay now or we shut you off in 30 minutes."', a: 'Hang up. Call the number on your bill and ask if you owe anything.' },
    { q: 'They say you can keep your lights on by paying with a gift card.', a: 'It\'s a scam. Don\'t pay. Tell the real power company and the FTC.' },
  ],
  'cat-21': [
    { q: 'A caller says you need a new Medicare card and asks for your number.', a: 'Hang up. Medicare cards are free and come in the mail. Call 1-800-MEDICARE yourself to check.' },
    { q: 'Someone offers a "free" back brace. They just need your Medicare number.', a: 'Say no. If your doctor didn\'t order it, don\'t share your number.' },
  ],
  'cat-22': [
    { q: 'It sounds just like your granddaughter. She was in a wreck and needs money now.', a: 'Hang up and call her on the number you already have. A voice can be copied. If she doesn\'t answer, call another family member.' },
    { q: 'The caller says, "Please don\'t tell Mom and Dad."', a: 'That\'s your sign. Scammers need it kept secret. Tell someone right away.' },
  ],
  'cat-23': [
    { q: 'Your screen freezes. A loud warning says to call Microsoft at the number shown.', a: 'Don\'t call. Real warnings don\'t list a number. Turn the computer off and on.' },
    { q: 'They say they refunded you too much by mistake. They want you to send some back.', a: 'Don\'t send it. There was no refund. Hang up and call your bank on the number on your card.' },
  ],
  'cat-24': [
    { q: 'You won a car! You only need to pay the taxes first.', a: 'It\'s a scam. Real prizes are free. Don\'t pay.' },
    { q: 'They mail you a check. Deposit it, keep some, and send the rest back.', a: 'Don\'t deposit it. The check is fake. When it bounces, the bank can take the money from you.' },
  ],
  'cat-25': [
    { q: 'A text from your bank says your card is locked. Tap here to fix it.', a: 'Don\'t tap. Call the number on the back of your card.' },
    { q: 'You get a code you didn\'t ask for. Then a caller asks you to read it to them.', a: 'Never share it. That code lets them into your account. Hang up.' },
  ],
  'cat-26': [
    { q: 'You\'ve talked online for two months. He works on an oil rig and needs $500 for a hospital bill.', a: 'Don\'t send it. If you\'ve never met and they ask for money, stop. Show the messages to someone you trust.' },
    { q: 'She asks you to receive some money and send it on to her cousin.', a: 'Say no. It may be stolen money, and moving it could make you part of a crime.' },
  ],
  'cat-27': [
    { q: 'An online friend made a lot in crypto. You put in $200, and the app says it\'s now $900.', a: 'The number on the screen may be fake. Letting you win a little is part of the trick. Don\'t add more.' },
    { q: 'You want your money out. They say you must pay a "tax" first.', a: 'Don\'t pay. The tax is another way to take your money. Report it today.' },
  ],
  'cat-28': [
    { q: 'An online store has $300 shoes for $29. It only takes a payment app.', a: 'Walk away. Search the store\'s name with the word "scam". When you do buy online, use a credit card.' },
    { q: 'Your order never came, and the seller stopped answering.', a: 'Write to your card company and dispute the charge. Save the order page, the receipt and every message.' },
  ],
  'cat-29': [
    { q: 'A bill comes for a phone you never bought.', a: 'Call that company\'s fraud department and ask them to close the account. Then freeze your credit with all three companies. It\'s free.' },
    { q: 'Your phone suddenly has no service, and your bill is paid.', a: 'Someone may have moved your number. Call your phone company from another phone right away.' },
  ],
  'cat-30': [
    { q: 'You lost $2,000 to a scam. A "recovery agent" calls and can get it back for $300.', a: 'Don\'t pay. That\'s often the second scam. Call your bank\'s fraud line yourself.' },
    { q: 'You paid with a gift card an hour ago. Is it too late?', a: 'Maybe not. Call the company on the back of the card now. Keep the card and the receipt.' },
  ],
  'cat-87': [
    { q: 'A free flashlight app wants to see your contacts and messages.', a: 'Say no and delete it. A flashlight doesn\'t need them.' },
    { q: 'You installed a free "cleaner". Now ads pop up all day, and the computer is slow.', a: 'Turn off Wi-Fi first. Run a full scan with antivirus software you already trust. Then change your passwords from a different device.' },
  ],
  'cat-33': [
    { q: '"You\'ll get a 10% bonus if you sign today."', a: 'Don\'t sign today. A bonus can cost more than it\'s worth. Ask for the page that shows the surrender charges.' },
    { q: 'You signed last week and now you\'re worried.', a: 'Look for the "free look" date in the contract today. You may still be able to cancel.' },
  ],
  'cat-34': [
    { q: 'After the free dinner, they want to visit your home to "review your papers".', a: 'Say, "Thanks for the meal. I don\'t book home visits." Then leave.' },
    { q: 'The speaker goes to your church. Is that enough to trust them?', a: 'No. Look them up, free, at Investor.gov. Ask your church leader if they checked too.' },
  ],
  'cat-35': [
    { q: 'A contractor says a reverse mortgage will make your new roof "free".', a: 'It isn\'t free. It\'s a loan on your home, and what you owe grows. Meet alone with a HUD-approved counselor first.' },
    { q: 'They want to leave your spouse off the loan to make it easier.', a: 'Stop. Your spouse may have to leave the home later. Bring them into every talk.' },
  ],
  'cat-36': [
    { q: '"To turn on your card, let\'s add credit protection."', a: 'Say, "No add-ons, please." You don\'t have to buy extras to use a card.' },
    { q: 'At your bank, someone offers you something that "pays more than savings".', a: 'Ask, "Is this covered by FDIC insurance, or can it lose money?" Take the papers home.' },
  ],
  'cat-39': [
    { q: 'A man at the door says he saw damage on your roof. He wants to come in.', a: 'Don\'t open the door. Say, "I don\'t buy at the door. Please leave."' },
    { q: 'You signed for new windows at your door yesterday. They say it\'s too late to cancel.', a: 'It may not be. Look for the cancellation form and the date. You may have three business days. Send it by certified mail and keep a copy.' },
  ],
  'cat-71': [
    { q: 'An officer asks, "Mind if I look in your car?" You don\'t want that.', a: 'Stay calm and say, "I don\'t agree to a search." Don\'t argue or block the officer.' },
    { q: 'A caller says there\'s a warrant for you, and you can clear it with a gift card.', a: 'Hang up. Courts don\'t take gift cards. Find the court\'s number yourself and ask.' },
  ],
  'cat-37': [
    { q: 'One bid is half the price of the other two. What do you ask?', a: 'Ask what\'s left out. Compare the bids line by line. Make sure all three cover the same work.' },
    { q: 'Halfway through, he says, "We found rot. It\'s another $2,000. Okay?"', a: 'Say, "Put that in writing with the price, and we\'ll both sign it before the work goes on."' },
  ],
  'cat-49': [
    { q: 'A great house for low rent. The owner is out of the country and will mail the keys once you pay.', a: 'Don\'t pay. It\'s a common scam. See the inside first, or send someone you trust.' },
    { q: 'The landlord says you can have a dog. The lease says no pets.', a: 'Get it written into the lease before you sign. Only the paper counts later.' },
  ],
  'cat-57': [
    { q: 'The salesperson asks, "What monthly payment works for you?"', a: 'Don\'t give a number. Say, "What\'s your best out-the-door price?" A low payment can hide a long, costly loan.' },
    { q: 'You love the used car. They say you don\'t need a mechanic to look at it.', a: 'Have your own mechanic check it before you sign. Don\'t count on being able to bring it back.' },
  ],
  'cat-48': [
    { q: 'Water is on the floor. Do you clean up first or take pictures first?', a: 'Make sure everyone is safe and shut off the water. Then take photos and video before you clean up.' },
    { q: 'The adjuster hands you a small check and a paper that says "final".', a: 'Don\'t sign yet. Get your own written repair estimate and compare it line by line.' },
  ],
  'cat-55': [
    { q: 'You came for an oil change. Now they say you need $1,400 in repairs today.', a: 'Say, "Please show me the worn part and write it down." If it isn\'t a safety problem, get a second quote.' },
    { q: '"You can\'t drive it like this."', a: 'Ask them to write down why. If you\'re not sure it\'s safe, have it towed to another shop to check.' },
  ],
  'cat-67': [
    { q: '"Everyone signs it. We just need it back by lunch."', a: 'Say, "I\'d like two days to read this." A fair employer will let you.' },
    { q: 'Your new job mails you a check and asks you to send part of it on for supplies.', a: 'Don\'t deposit it. It\'s a scam, not a job.' },
  ],
  'cat-05': [
    { q: 'You\'re in the chair. They hand you a form for a credit card to pay for a crown.', a: 'Don\'t sign in the chair. Ask for the plan with a price for each item, and take it home.' },
    { q: 'They want to do four crowns at once. Nothing hurts.', a: 'Ask what must be done now and what can wait. Get a second opinion on big work.' },
  ],
  'cat-02': [
    { q: 'Your refill is a different color this time, and no one said why.', a: 'Don\'t take it yet. Call the pharmacist and ask.' },
    { q: 'The price went up, and you\'re thinking of taking half.', a: 'Call the pharmacist first and say so. Ask, "Is there a cheaper option that\'s safe for me?"' },
  ],
  'cat-07': [
    { q: 'They ask you to sign as the "responsible party" for your mom.', a: 'Stop and ask what it means. Say, "I\'m signing only as her representative. I don\'t agree to pay from my own money."' },
    { q: '"Sign now or you lose the bed."', a: 'Ask for a full copy to read at home. If they push, call the long-term care ombudsman. It\'s free.' },
  ],
  'cat-79': [
    { q: 'The vet says your dog needs $3,000 of tests. You have $600.', a: 'Say, "I love my pet, and my budget is $600. What would you do first?"' },
    { q: 'They ask you to sign a form for any care "as needed".', a: 'Write a dollar limit on it. Ask them to call you before they go over it.' },
  ],
  'cat-43': [
    { q: 'The day before closing, an email gives you new wire instructions.', a: 'Don\'t send it. Call the closing office on a number you already had, and read the details back.' },
    { q: '"Skip the inspection and you\'ll win the house."', a: 'Think hard. You could buy a big problem you can\'t see. Ask what else could make your offer stronger.' },
  ],
  'cat-45': [
    { q: 'A lender says, "Your payment drops $200 a month!"', a: 'Ask for a Loan Estimate. Compare the total cost with at least two other lenders. A longer loan can cost more in the end.' },
    { q: 'You\'re behind on payments. A company will "save your home" for a fee up front.', a: 'Don\'t pay. Call your loan company and ask for "loss mitigation". Then call a HUD-approved housing counselor.' },
  ],
  'cat-61': [
    { q: 'A collector calls about a debt you don\'t remember.', a: 'Say, "I don\'t discuss debts by phone. Send me the details in writing." Give no bank details.' },
    { q: '"Just pay $20 today to show good faith."', a: 'Not yet. In some states, a small payment on an old debt can restart the clock for a lawsuit. Get the proof in writing first.' },
  ],
  'cat-17': [
    { q: 'You ask for prices. They say, "Let\'s talk about your loved one first."', a: 'Say, "Please give me your General Price List." They must give you one to keep.' },
    { q: 'They say the law requires embalming.', a: 'Ask which law, in writing. It isn\'t required except in certain special cases.' },
  ],
  'cat-13': [
    { q: 'A company sells everyone the same trust for $3,000.', a: 'First ask, "What does a trust fix for me that a will doesn\'t?" Not everyone needs one.' },
    { q: 'You signed a trust, but the house is still in your own name.', a: 'The trust only controls what\'s moved into it. Ask how to put the house in, or if a simpler paper would do.' },
  ],
  'cat-15': [
    { q: '"This trust price is only good tonight."', a: 'Leave. Say, "I don\'t sign anything at a presentation."' },
    { q: 'To set up your trust, they ask for all your account statements.', a: 'Say no. Sometimes the trust is just a way to see your money and sell you an annuity.' },
  ],
  'cat-11': [
    { q: 'Your nephew brings a form and a notary. He wants you to sign today.', a: 'Don\'t sign today. This paper gives real control of your money. Read it with someone who won\'t gain from it.' },
    { q: 'You gave your daughter power of attorney. Now you\'ve changed your mind.', a: 'You can cancel it. Do it in writing, and tell her and your bank.' },
  ],
  'cat-50': [
    { q: 'There\'s a paper on your door that says "3 days". Do you have to pack?', a: 'Not yet. A notice isn\'t a court order. Read what it says, find the date, and call 211 today for rent help.' },
    { q: 'You paid the rent you owed. Do you still go to court?', a: 'Yes. Go to the hearing and bring your receipt. If you miss it, you can lose.' },
  ],
  'cat-62': [
    { q: 'You get court papers for a debt you don\'t think is yours. Can you ignore them?', a: 'No. If you don\'t answer by the date, you can lose automatically. Answering doesn\'t mean you agree you owe it.' },
    { q: 'You set up a payment plan by phone. Is the court case over?', a: 'No. You still have to answer. Ask the court clerk how to file, and whether there\'s a fee waiver.' },
  ],
  'cat-73': [
    { q: 'You call to cancel. They offer you half price, then pass you to someone else.', a: 'Just repeat, "Please cancel it now, and send me an email that confirms it."' },
    { q: 'You cancelled last month, but they charged you again.', a: 'Write to your card company and dispute it. Send the proof that you cancelled.' },
  ],
  'cat-74': [
    { q: 'You\'re two hours into a "90-minute" presentation. Can you leave?', a: 'Yes, any time. Say, "No, thank you. I\'m leaving now. Please give me the gift you promised."' },
    { q: 'A company already has a buyer for your timeshare. They just need a fee first.', a: 'Don\'t pay. Call the resort yourself and ask if it has a program to take it back.' },
  ],
  'cat-72': [
    { q: 'A notario says he can get you a work permit fast.', a: 'Walk away. In the United States, a notary isn\'t a lawyer and can\'t represent you. No one can promise a result.' },
    { q: 'They ask you to sign a blank form. They\'ll fill it in later.', a: 'Never sign a blank form. Read every line first, and keep a copy.' },
  ],
  'cat-86': [
    { q: 'A company will teach you to earn $5,000 a week from home. The starter kit is $499.', a: 'Don\'t pay. No one can promise what you\'ll earn. Ask for proof in writing, and take a week.' },
    { q: 'A letter says you must pay $150 for your federal tax ID number.', a: 'Don\'t pay. It\'s free from the IRS.' },
  ],
  'cat-60': [
    { q: 'The other driver\'s insurer calls and wants to record you.', a: 'Say, "Not today." You can get advice first. Ask for their name and the claim number.' },
    { q: 'They say your car is totaled and offer less than you think it\'s worth.', a: 'Ask for the full report. Check the mileage and options. Send them ads for three to five similar cars near you.' },
  ],
  'doctor-visit': [
    { q: 'The doctor talks fast, and you didn\'t understand.', a: 'Say, "Let me say it back to you, to be sure I have it right."' },
    { q: 'You feel fine now. Can you stop the medicine?', a: 'Ask your doctor or pharmacist first. Stopping some medicines suddenly can hurt you.' },
  ],
  'health-insurance': [
    { q: 'Your insurer says no on the phone.', a: 'Ask for the reason in writing. Then ask, "What is the exact deadline for my appeal?"' },
    { q: 'You lost your appeal. Is that the end?', a: 'Often not. Ask how to get an outside review. The time to ask is short, so check your letter today.' },
  ],
  'senior-care': [
    { q: 'The tour was lovely. Are you ready to sign?', a: 'Not yet. Go back without calling first, at a different time of day. See if it looks the same.' },
    { q: 'The price seems good. What should you ask?', a: '"Which services are included, and which cost extra?" Get the answer in writing.' },
  ],
}
