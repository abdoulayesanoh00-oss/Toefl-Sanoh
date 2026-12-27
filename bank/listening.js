/*
 * Listening sets.  Lines starting with W:, M: or N: are spoken by a woman, a man or a narrator.
 * In @cr blocks, each line is one item: sentence heard | best response | wrong | wrong | wrong | explanation
 */
Bank.addSets(String.raw`
@cr 1
Would you mind turning down the music? | Oh, sorry. Is that better? | Yes, I love this song. | I turned left at the corner. | The band plays on Fridays. | A request: the speaker apologizes and does it.
How was your presentation this morning? | Better than I expected, actually. | At nine o'clock. | In the main lecture hall, at nine. | I'll present it tomorrow. | How was asks for an opinion.
Do you know if the cafeteria is still open? | I think it closes at eight. | I had soup for lunch. | Yes, I opened the door. | It's a nice place to eat. | An indirect but useful answer.
I can't find my student ID anywhere. | Have you checked your jacket? | I'm a second-year student. | It's a good idea. | Yes, I found it interesting. | A problem calls for help.
Why don't we take a break? | Good idea. I need some coffee. | Because it was broken. | I can fix it for you. | We took the bus. | Why don't we = a suggestion.
How often does the shuttle run? | Every fifteen minutes. | About three miles. | I run every morning. | From the library. | How often asks for frequency.
You've met my roommate, haven't you? | Yes, at the welcome party. | There's room for one more. | He's in room twelve. | I'll meet you at six. | Tag question: confirm the fact.
Could you give me a hand with these boxes? | Sure, where do they go? | My hands are cold. | I gave it to her. | They're made of paper. | Give me a hand = help me.
When is the paper due? | A week from Thursday. | On the printer. | Because I was sick. | It's five pages long. | When asks for a date.
I heard you got the job! | Thanks! I start on Monday. | I'm sorry to hear that. | It's hard work, isn't it? | No, I didn't hear anything. | Good news: thank the speaker.
Which bus goes downtown? | Either the 12 or the 40. | It leaves from downtown. | I usually drive. | Two dollars. | Which asks for a choice.
Did you finish the reading? | Most of it. | It was red. | At the library. | Yes, she did. | A partial yes.
What's your new professor like? | She's really clear and funny. | She likes tennis and old movies. | I like her too. | In Hall B. | What's… like asks for a description.
I'm thinking of dropping this class. | Really? What's the problem? | Be careful, it's fragile. | I picked it up. | The class is at noon. | Shows concern.
Is this seat taken? | No, go ahead. | Yes, I took the train. | It's very comfortable. | I'll take two, please. | The person may sit down.
How do I get to the registrar's office? | It's just past the bookstore. | You need a form. | They open at nine on weekdays. | I got there late. | How do I get to asks for directions.
Let's meet in front of the gym. | OK, what time? | I already met him. | It's a large building. | The front door is locked. | Accepts and asks for a detail.
Have you ever been to the art museum? | No, but I'd love to go. | She's a wonderful artist. | It has three floors. | Yes, I'm going tomorrow for the first time. | Experience question, natural answer.
There's no more paper in the printer. | I'll get some from the office. | My paper is about history. | I printed it yesterday. | It's a new model. | Offers a solution.
Whose umbrella is this? | It might be Karen's. | It's raining again. | In the corner. | Yes, it is. | Whose asks about the owner.
Can I borrow your notes from Tuesday? | Of course. I'll send you a picture. | I noticed that too. | It was on Tuesday. | I didn't write to him, but I should have. | Accepts the request.
Do you want to share a taxi? | Sure, that would be cheaper. | The driver was polite. | I paid ten dollars. | Texas is far away. | Taxi and Texas sound alike: a trap.
I'm afraid the doctor is running late. | How long should I expect to wait? | He runs every day, even in the winter. | Don't be afraid. | Yes, I was late. | Running late = behind schedule.
Who's in charge of the event? | You should talk to Marcus. | It's free of charge. | On the second floor. | Next Saturday. | Who asks for a person.
Would you rather sit inside or outside? | Outside, if it's not too windy. | Yes, please. | I'd rather not say where I was. | The chairs are new. | A choice between two options.
My computer keeps shutting down. | Maybe the battery is getting old. | I'll shut the window. | It was a good deal. | Keep it, please. | Offers an explanation.
What did the adviser suggest? | Taking statistics next semester. | She's a good adviser. | I suggested it to her last week. | At two thirty. | What asks for the content.
The library is closed on Sunday, right? | Not during exam week. | Yes, on the right. | It's close to here. | I went there on Saturday. | Corrects the assumption.
How long have you lived here? | Since last August. | Two miles. | I live alone. | For the next year. | How long + present perfect.
Do you need any help with that form? | Actually, yes. What does this line mean? | It's a formal event. | I helped her yesterday, so she's fine now. | No, it isn't. | Accepts the offer.
I missed the first ten minutes. | Don't worry, they only went over the schedule. | I miss you too. | It lasts ten minutes. | You should win next time if you practice more. | Reassures the speaker.
What time does the store open? | Not until ten. | It's on Main Street. | Since 1995. | They sell shoes. | Not until ten = at ten.
Could you tell me where the restroom is? | Down the hall, on your left. | You should rest. | It's a large room. | I told him already, before lunch. | Directions.
Why was the game cancelled? | Because of the rain. | At the stadium. | Next Saturday. | They won it. | Why asks for a reason.
I think we should start over. | You're right. This isn't working. | It's over there. | The star was late. | We started at noon and finished at two. | Start over = begin again.
Are you coming to the concert tonight? | I have to work, unfortunately. | It was very loud. | I came by bike. | The tickets were sold there. | An indirect no with a reason.
How much is this backpack? | It's on sale for thirty dollars. | It's quite heavy. | About five books. | I'll be back soon, in about ten minutes. | How much is = price.
Should I print the essay or email it? | She prefers paper copies. | It's about the ocean. | I sent a male cat. | Yes, you should. | Indirectly: print it.
I'm sorry I'm late. | That's all right. We've just begun. | I'm later than you, but only by a minute. | It's half past ten. | See you later. | Accepts the apology.
Has the mail come yet? | Not that I know of. | He's very male. | I'll mail it for you. | Yes, I'm coming. | Not that I know of = I don't think so.

@cr 2
You wouldn't happen to have a charger, would you? | I left mine at home, sorry. | It happened yesterday. | Yes, they charged me twice. | I wouldn't do that. | A polite request, refused with a reason.
I thought the exam was going to be impossible. | Me too, but it wasn't that bad. | Good luck with it! | It's impossible to say. | I'll think about it. | Going to be impossible: it turned out easier.
How come nobody told me about the meeting? | Didn't you get the email? | I came by train. | It starts at three. | Nobody was hurt. | How come = why.
I could really use a vacation. | Tell me about it! I'm exhausted too. | You can use mine. | I used to go there when I was a child. | It's very useful. | Tell me about it = I agree.
Shouldn't we have turned at the last light? | You're probably right. Let's check the map. | It's quite light outside for this time of year. | I'll turn it off. | Yes, it's my turn. | Shouldn't we have = I think we missed it.
Professor Chen is a tough grader, isn't she? | Maybe, but her comments are really helpful. | The meat is tough. | I'm in the tenth grade, and my sister is too. | No, she's a teacher. | Agrees in part.
I'm not sure this is worth sixty dollars. | We could look for a used one. | I'm sure of it. | It's the worst one. | Sixty people came. | Doubt about price: an alternative.
Any chance you could cover my shift on Friday? | It depends. What time does it start? | I changed my shirt. | There's no cover on it, so be careful. | Fridays are busy. | A conditional reply to a request.
The professor said the deadline is flexible. | I still want to finish on time. | It bends easily. | The line is long, so we may have to wait. | He passed away. | A natural reaction to the news.
Have you had a chance to look over my draft? | I'm halfway through it. | There's a draft from the window. | I looked it up. | By chance, yes. | Look over = review.
I would have called, but my phone died. | No problem. I figured it was something like that. | I'm so sorry for your loss. Were you two close? | Call me later, then. | Who did you call? | He did not call; the friend is understanding.
Isn't it a bit early to be putting up decorations? | It's never too early for me! | I got up at six. | The decorator was late. | No, it's a big one. | A light disagreement.
So, are you in or out? | Can I let you know tomorrow? | I'm inside the building. | It's cold outside. | Out of milk. | In or out = will you take part.
I can't believe they're out of tickets already. | We should have booked last week. | I believe you. | It's out of the question. | They came out early. | Regret about not booking.
Do you think I should bring this up with the director? | Yes, but choose the right moment. | I'll carry it for you. | She was brought up in Peru. | It's too heavy. | Bring up = mention.
You look like you haven't slept in days. | Is it that obvious? | You look like my cousin. | I slept in it. | It's been a nice day. | An indirect yes.
What's the point of having a meeting with no agenda? | I was wondering the same thing. | It's a sharp point. | Three points each. | It's on the calendar for Monday at ten. | Shares the criticism.
I'm swamped with work this week. | Is there anything I can take off your hands? | I don't like swimming, especially in cold water. | The swamp is far away. | Take it off, then. | Swamped = very busy; offers help.
That went better than last time. | Practice pays off. | How much did you pay? | It went that way. | It's the last one. | Pays off = brings results.
Would it kill them to answer an email? | I know. I've been waiting for a week. | Nobody was killed. | I'll email the police if it happens again. | Yes, it's dangerous. | An expression of annoyance.
I guess we'd better call it a day. | Fine by me. I'm worn out. | What did you call it? | It's Tuesday. | I'll call you every day. | Call it a day = stop working.
Weren't you supposed to be in Chicago? | My flight got cancelled. | I suppose it's nice. | It's a big city. | I was born there. | Explains why he is still here.
I don't think I'm cut out for chemistry. | Give it a few more weeks before you decide. | Did it hurt? | Cut it in half. | I'll be out at three, so call me before that. | Not cut out for = not suited to.
Could you make it to the later session instead? | I'd have to move a few things around. | I didn't make it myself. My mother did. | It was made in Italy. | Later, alligator. | Possible, but with difficulty.
He's bound to notice that the vase is missing. | Then we'd better tell him ourselves. | He's tied up at work until late tonight. | I'll miss him. | It's a notice board. | Bound to = certain to.
If only I'd saved the file before it crashed. | Check the backup folder. | Was anyone injured? | You're a lifesaver. | I'd like only one. | Regret: suggests a solution.
I take it you're not a fan of jazz. | What gave it away? | Take two of them. | The fan is broken. | I gave it to him. | What gave it away = how did you guess?
We might as well walk; the bus is never on time. | True, and it's a nice evening. | I'm not well today. I have a cold. | Its time is up. | I walked into it. | Might as well = it's the best option.
I've been meaning to ask you about your trip. | It's a long story. Got a minute? | What does it mean? | She was mean to me. | I tripped on the stairs. | Been meaning to = planned to.
Honestly, I could take it or leave it. | Then let's pick something you'll enjoy. | Leave it on the table, next to the lamp. | I took it yesterday. | When are you leaving? | He has no strong feeling about it.
The new schedule doesn't leave much room for error. | We'll have to be extra careful. | The room is on the left. | There's plenty of space. | It leaves at seven. | Little room for error = must be careful.
How are you holding up? | It's been a rough week, but I'm managing. | I'm holding a cup. | Up on the third floor, next to the elevator. | Hold on a second. | Asks how someone is coping.
I'm on the fence about studying abroad. | What's holding you back? | Get down from there! | I live abroad. | The fence needs paint. | On the fence = undecided.
They ended up offering her the position. | She must be thrilled. | It ended at five. | In what position? | What a sad ending. | Good news about someone.
Don't tell me the printer is broken again. | I'm afraid so. | I won't tell anyone. | He's broke. | I told you a story. | Confirms the bad news.
It slipped my mind completely. | It happens. You can still do it tonight. | Be careful, it's icy in front of the house. | I don't mind. | Are you hurt? | Slipped my mind = I forgot.
I was under the impression that lunch was included. | Only for people who registered early. | I was impressed too. | It was delicious. | It's under the table, next to your bag. | Corrects a false belief.
You can say that again! | I know, right? It's ridiculous. | OK. You can say that. | Sorry, I'll speak louder. | I said it only once. | You can say that again = I fully agree.
Is there any way around taking the lab course? | Not unless you've taken one elsewhere. | It's around the corner, past the parking lot. | Take the second road. | The lab is this way. | Way around = a means of avoiding.
She's got a lot on her plate right now. | Then let's not add to it. | Is she still hungry? | It's a big plate. | Pass it to me. | A lot on her plate = many responsibilities.

@conv 1 | A lost book
M: Excuse me, I got an email saying I owe a fine for an overdue book. But I returned it two weeks ago.
W: Let me check. Your name?
M: Daniel Ruiz.
W: Hmm, the system says it's still out. Did you hand it to someone at the desk?
M: No, I put it in the box outside, because you were closed.
W: Ah. That box was blocked for a few days, and some returns were never scanned. I'll have a look at the shelf. If it's there, I'll cancel the fine right away.
M: Great. Should I wait here?
W: It may take ten minutes. You could sit down and I'll call you.
? main | Why does the man speak to the woman? | He has been charged for a book he returned. | He wants to borrow a book for two weeks. | He cannot find a book on the shelf. | He wants to pay a fine. | He returned the book, but received a fine.
? detail | What will the woman do next? | Look for the book | Call the man at home | Repair the box | Send an email | She will have a look at the shelf.

@conv 1 | Choosing a course
W: Professor, do you have a minute? I'm trying to decide between Statistics and Computer Science for next term.
M: What are you planning to major in?
W: Psychology, probably.
M: Then I'd take Statistics first. You'll need it for the research methods course.
W: I was worried that it might be too hard. I haven't done any math since high school.
M: Lots of students are in the same position. There's a free tutoring center, and the first weeks are a review.
W: That helps. I'll sign up today, before it fills up.
? main | What are the speakers mainly discussing? | Which course the woman should take | Why the woman failed a course | How to become a tutor | When the research project begins | Statistics or Computer Science.
? inference | Why had the woman hesitated? | She doubted her math skills. | She disliked psychology. | The course was already full. | The tutoring center was expensive. | "I haven't done any math since high school."

@conv 1 | A broken heater
W: Hi, I live in room 214. My heater stopped working last night.
M: I'm sorry to hear that. Have you filled out a repair request online?
W: I tried, but the page wouldn't load.
M: Yeah, the site has been down since this morning. I can write it up here. Is anyone home this afternoon?
W: I have class until three, but my roommate will be there.
M: Perfect. Someone should come by around two. In the meantime, I can lend you a small electric heater.
W: That would be wonderful, thanks.
? main | What is the woman's problem? | Her room is not being heated. | Her roommate has moved out. | She forgot her class schedule. | She cannot find room 214. | Her heater stopped working.
? detail | Who will probably be in the room when the repair person arrives? | The woman's roommate | The woman | The man | Nobody | She has class until three; the repair is around two.

@conv 1 | A change of plans
M: Are we still on for the movie tonight?
W: Actually, I was going to call you. My sister's train arrives at seven, and I have to pick her up.
M: Oh, that's fine. What about tomorrow?
W: Tomorrow works. But could we go to the earlier show? I have an eight o'clock class on Friday.
M: Sure. There's one at five thirty. Bring your sister, if she'd like to come.
W: She'd love that. I'll get the tickets online, so we don't have to stand in line.
? inference | Why can't the woman go to the movie tonight? | She has to meet her sister. | She has an early class. | The tickets are sold out. | She has already seen the film. | Her sister's train arrives at seven.
? detail | What will the woman do? | Buy the tickets | Call the theater | Skip her class on Friday | Take a train | "I'll get the tickets online."

@conv 1 | At the bike shop
W: Hi. I bought this bike here last month, and the brakes are making a strange noise.
M: Let me see. It's probably just dust. Have you been riding in the rain?
W: Almost every day.
M: That explains it. I can clean and adjust them now. It takes about half an hour.
W: Is there a charge?
M: Not in the first three months. After that, it's fifteen dollars.
W: Great. I'll grab a coffee next door and come back.
? main | Why did the woman come to the shop? | Her brakes are noisy. | She wants to buy a bike. | She wants her money back. | Her bike was stolen. | The brakes make a strange noise.
? inference | How much will the woman pay today? | Nothing | Three dollars | Fifteen dollars | Half the usual price | The bike is a month old, so there is no charge.

@conv 1 | Group project
M: Have you heard from Jason? He hasn't sent his part of the slides.
W: Not since Monday. He said that he'd been sick.
M: The presentation's on Thursday. Should we tell the professor?
W: Let's not do that yet. I'll message him tonight. If he can't finish, we could divide his section between us.
M: OK. I could take the graphs. I'm fast with those.
W: And I'll do the introduction. Let's meet tomorrow at noon to put everything together.
? main | What problem are the speakers discussing? | A group member has not finished his work. | The professor changed the date of the presentation. | The slides were lost. | They disagree about the topic. | Jason has not sent his part.
? detail | What will the woman do tonight? | Contact Jason | Make the graphs | Meet the professor | Give the presentation | "I'll message him tonight."

@conv 1 | The language exchange
W: You speak Spanish really well! How did you learn?
M: Mostly through the language exchange at the student center. You talk for half an hour in English, then half an hour in the other language.
W: Do you have to pay?
M: No, it's free. You just fill out a form, and they find you a partner.
W: I'd love to practice my Arabic, but I'm still a beginner.
M: So was I. My first partner and I mostly pointed at pictures.
W: Ha! OK, you've convinced me. Where do I get the form?
? detail | How did the man improve his Spanish? | By talking with a partner | By taking an expensive course | By living in Spain | By studying pictures alone | Through the language exchange.
? inference | Why does the man mention pointing at pictures? | To show that beginners are welcome | To complain about his first partner | To recommend a picture book | To explain why he stopped | He reassures the woman about her level.

@conv 1 | Housing question
M: Hello, I'd like to change rooms, if possible.
W: Is there a problem with your roommate?
M: No, he's great. It's the street. There's construction right under my window, and it starts at six every morning.
W: I understand. We don't have any single rooms, but there's a double on the garden side of Lowell House.
M: Would I have to pay more?
W: No, it's the same price. But you'd have to move by Sunday.
M: That's quick, but I can manage. Can I see it first?
W: Of course. I'll get the key.
? main | Why does the man want to move? | His room is noisy. | He dislikes his roommate. | His room is too expensive. | He wants to live alone. | Construction starts at six under his window.
? detail | What will the speakers probably do next? | Visit a room | Sign a contract | Call the roommate | Wait until Sunday | She is getting the key.

@conv 2 | Research position
W: Dr. Harris, I saw your notice about a research assistant. I'm very interested, though I'm only a second-year student.
M: Year isn't what worries me. The work involves coding interviews, hours and hours of them. Most people find it tedious after a week.
W: I transcribed interviews for a radio station last summer. I actually found it relaxing.
M: Did you? That puts you ahead of half the applicants. The catch is that I need someone through the end of August.
W: Hmm. I had planned to go home in July.
M: Well, part of it could be done remotely, as long as the recordings stay on our server.
W: In that case, count me in.
? inference | What does the man imply about the woman's experience? | It makes her a strong candidate. | It is less important than her year of study. | It took place too long ago. | It does not match the work. | "That puts you ahead of half the applicants."
? detail | What makes the woman accept the position? | Some of the work can be done from a distance. | The work ends in July. | The pay is better than expected. | The recordings can be taken home over the summer. | Part of it could be done remotely.

@conv 2 | A disputed grade
M: Professor Lin, I was hoping to talk about my essay. I put a lot of work into it, and I was surprised by the grade.
W: I could tell that you'd read widely. But let me ask you something: in one sentence, what were you arguing?
M: That... well, there were several causes of the strike, and historians see them differently.
W: Exactly. That's a survey, not an argument. You told me what everyone else thinks.
M: So I should have picked a side?
W: You should have weighed them. Which cause mattered most, and why? If you revise it with that in mind, I'll take another look.
M: By when?
W: Shall we say the 15th?
? inference | What does the professor think is wrong with the essay? | It does not present the student's own position. | It is based on too few sources to be convincing. | It is too long. | It contains factual errors. | It is a survey, not an argument.
? detail | What will the student probably do? | Rewrite the essay | Choose another topic | Accept the grade | Interview historians | He may revise it by the 15th.

@conv 2 | The rehearsal room
W: Is it true that they're closing the rehearsal rooms on the third floor?
M: Not closing, exactly. They're turning two of the five into a recording studio.
W: Well, that's easy for them to say. It's already impossible to get a slot after four.
M: I felt the same way until I saw the plans. The studio will be open to students, and they're extending the hours to midnight.
W: Midnight? Hmm. That might actually work out better for our band.
M: That's what I figured. There's a meeting on Wednesday, if you want to ask questions before it's final.
? inference | How does the woman's attitude change? | She becomes more open to the plan. | She becomes angrier about the plan. | She loses interest in music. | She decides to leave the band. | "That might actually work out better."
? detail | What is true about the plan? | It has not yet been completely decided. | It will close all five rooms. | It will reduce the opening hours. | It is only for professional musicians. | The meeting takes place "before it's final".

@conv 2 | An internship offer
M: You don't look very happy for someone who just got an offer.
W: I am, it's just that they want an answer by Friday, and I'm still waiting to hear from the museum.
M: And the museum is your first choice?
W: By a mile. But it's not as if I can tell the bank that they're my plan B.
M: No, but you could ask for more time. Companies expect that. The worst they can say is no.
W: And if they do?
M: Then call the museum, and explain that you have another offer. It has a way of speeding things up.
W: I hadn't thought of that. I'll write to the bank first.
? main | What is the woman's problem? | She must answer one offer before hearing about another. | She has been rejected by the museum she wanted to join. | She has accepted two positions. | She does not want to work at all. | Deadline Friday, museum still silent.
? inference | What does the man suggest about mentioning another offer? | It may lead to a faster decision. | It may offend the museum. | It should be done only by letter. | It is dishonest. | "It has a way of speeding things up."

@conv 2 | Field trip costs
W: I got your email about the geology trip. Three hundred dollars is more than I was counting on.
M: I know. The bus company raised its prices, and there was nothing we could do.
W: Is there any kind of support? I'd hate to miss it.
M: There's a small fund. It won't cover everything, but it usually pays about half. The form is a bit of a pain, though: two pages and a letter.
W: A letter from whom?
M: Any instructor who knows you. I'd do it myself, but I sit on the committee.
W: OK, I'll ask Professor Diaz. When does it have to be in?
M: Technically tomorrow, but if the form arrives on time, the letter can follow.
? detail | Why can't the man write the letter? | He helps to decide who receives the money. | He does not know the woman well enough to write one. | He will be away on the trip. | He teaches a different subject. | "I sit on the committee."
? inference | What should the woman do first? | Complete the form | Pay the full price | Contact the bus company | Wait for the letter | The form must arrive tomorrow; the letter can follow.

@conv 2 | A misunderstanding
M: I thought you'd be at the seminar. Everyone was asking for you.
W: What seminar?
M: The one on urban planning. You're on the program!
W: That's next Tuesday. I have it right here. Oh no. This is the old version, isn't it?
M: They sent a new one last week. Maybe it went to your spam folder.
W: I feel terrible. I should write to the organizer at once.
M: I ran into her on the way out. She was more worried than annoyed. They moved your talk to Thursday, if you can make it.
W: I'll make it, whatever it takes.
? main | Why did the woman miss the seminar? | She was using an outdated program. | She was not feeling well. | She was never invited to speak. | She was meeting the organizer. | She had the old version.
? inference | How did the organizer feel? | Concerned about the woman | Furious with the woman | Pleased by the change | Indifferent to the problem | "More worried than annoyed."

@conv 2 | The writing center
W: So, what are we working on today?
M: My application essay. My friends say it's fine, but "fine" is what worries me.
W: I see what you mean. Read me the opening.
M: "Ever since I was a child, I have been passionate about science."
W: OK, stop there. How many people do you think begin like that?
M: Probably a lot.
W: Tell me about something that only happened to you.
M: Well, when I was twelve, I flooded our kitchen trying to build a water filter.
W: Now that's an opening.
? inference | What does the woman think of the original opening? | It is too common. | It is too personal. | It is too long. | It is grammatically wrong. | Many people begin like that.
? inference | What does the woman mean when she says "Now that's an opening"? | The man should begin with the kitchen story. | The writing center is about to open. | There is still a free place on the writing program. | The man should fix the kitchen first. | She has found an original beginning.

@ann 1 | Library hours
N: Good evening, everyone. The library will be closing in thirty minutes. If you'd like to borrow books, please bring them to the front desk before nine forty-five. Remember that, starting next Monday, we'll be open until midnight for the exam period. During those two weeks, group study rooms must be reserved online, and each group may use a room for up to two hours. Thank you, and have a good night.
? main | What is the main purpose of the announcement? | To inform visitors about closing time and exam period rules | To announce that the library will be closed for two weeks | To invite students to a study group | To ask visitors to return overdue books | It covers tonight's closing and the coming changes.
? detail | What must students do to use a group room during the exam period? | Reserve it on the internet | Ask at the front desk | Arrive before nine forty-five | Pay for two hours | Rooms must be reserved online.

@ann 1 | A guest speaker
N: Before we get into today's topic, I have some good news. Next Tuesday, we'll have a guest: Dr. Amara Diallo, who has spent ten years studying sea turtles in the Pacific. She'll speak during our regular class time, but we'll meet in the auditorium, because two other classes will be joining us. Please read her short article before then. It's on the course page. And have at least one question ready.
? detail | What will be different next Tuesday? | The location of the class | The time of the class | The length of the class | The date of the exam | Same time, but in the auditorium.
? detail | What are students asked to prepare? | A question for the speaker | An article about turtles | A short presentation | A list of guests | "Have at least one question ready."

@ann 1 | Campus fitness center
N: Hello, everybody, and welcome to the fitness center orientation. A few quick rules. Always bring a towel, and wipe the machines after you use them. Outdoor shoes aren't allowed in the weights area, so please change in the locker room. The pool is closed this week for cleaning, but it will reopen on Saturday. And if you've never used the machines, don't worry: our staff offer a free introduction every weekday at noon.
? inference | Who is the speaker probably addressing? | New users of the center | The cleaning staff | Professional athletes | Swimming teachers | It is an orientation with basic rules.
? detail | What is true about the pool? | It cannot be used this week. | It opens at noon. | It requires special shoes. | It is free on Saturdays only. | Closed this week for cleaning.

@ann 1 | Bus trip
N: Can I have your attention, please? The bus for the science museum will leave from the north gate at eight fifteen, not from the main entrance, as we said yesterday. Please be there ten minutes early. Lunch is provided, but bring your own water. If you have paid for the trip and can't come, tell me today, because we have several students on the waiting list.
? main | What has changed? | The place where the bus will leave from | The museum that students will visit | The price of the trip | The day of the trip | North gate instead of the main entrance.
? detail | Why should students who cannot come tell the speaker today? | Other students would like to go. | The lunch must be cooked. | The money will be returned before the trip. | The bus is too small. | There is a waiting list.

@ann 1 | Lab safety
N: OK, before you put on your gloves, listen carefully. Today we'll be working with a weak acid. It isn't dangerous if you follow the rules, but it can irritate your skin. So keep your goggles on at all times, even when you're only watching your partner. If you spill anything, don't try to clean it up yourself. Call me first. And please, no food or drinks on the tables.
? main | What is the speaker mainly doing? | Giving safety instructions | Explaining the results of an experiment | Teaching students to clean a table | Describing how acids are made | Rules before the experiment.
? detail | What should students do if they spill something? | Tell the instructor | Clean it quickly | Take off their gloves | Ask their partner for help | "Call me first."

@ann 2 | Course change
N: One last thing before you go. As some of you have noticed, the final exam clashes with the national engineering competition. I've spoken to the department, and rather than moving the date, we're going to offer an alternative: you can either take the exam as planned, or submit a research paper of about ten pages by the same day. The paper isn't the easy option, believe me. Whichever you choose, I need your decision in writing by the end of next week. After that, there's no switching.
? main | What is the announcement mainly about? | A choice between two forms of assessment | The cancellation of the final exam | The rules of an engineering competition | A new date for the exam | An exam or a paper.
? inference | What does the professor imply about the research paper? | It requires as much effort as the exam, or more. | It is intended for students who have low grades. | It may be handed in later. | It will be shorter than usual. | "The paper isn't the easy option, believe me."

@ann 2 | Theater auditions
N: Hi, all. Auditions for the spring play are this Thursday and Friday from five to eight. You don't have to be a theater major. In fact, half of last year's cast had never set foot on a stage. Prepare a one-minute speech from any play, except the one we're putting on, please. We've seen what happens when forty people recite the same lines. If acting isn't your thing, we're also desperate for people to build sets.
? inference | Why are students asked not to choose a speech from the spring play? | The judges would hear the same text too many times. | The text has not been finished. | The play is too difficult for beginners to understand. | The speech would be too short. | "Forty people recite the same lines."
? detail | What is said about last year's cast? | Many of them had no experience. | All of them studied theater. | They built the sets themselves. | They performed on Thursday and Friday. | Half had never set foot on a stage.

@ann 2 | Network maintenance
N: This is a message from Information Services. The campus network will be upgraded on Saturday night. We expect to be offline from eleven p.m. until about four a.m., although past experience suggests that you'd be wise not to plan anything urgent before Sunday noon. Work saved on your own computer won't be affected, but anything open in the shared folders should be closed beforehand. Email will continue to arrive; you just won't see it until service is restored.
? inference | What does the speaker suggest about the upgrade? | It may take longer than planned. | It will delete saved files. | It has been postponed until Sunday. | It will take place during the day. | "Past experience suggests" planning nothing before noon.
? detail | What should users do before Saturday night? | Close files in shared folders | Save their email messages | Turn off their computers | Contact Information Services | Anything open in shared folders should be closed.

@ann 2 | Scholarship information
N: I've had a number of questions about the Whitfield Scholarship, so let me clear a few things up. It is not limited to science students, despite what the poster says; that was a printing mistake. Grades matter, but the committee gives equal weight to community work. And contrary to rumor, you can apply even if you already receive other support. The one thing they won't forgive is a late application. Last year, an excellent candidate missed the deadline by eleven minutes.
? main | What is the speaker's purpose? | To correct false information | To announce the winner of a scholarship | To criticize last year's candidate | To encourage only science students to apply | "Let me clear a few things up."
? purpose | Why does the speaker mention "eleven minutes"? | To stress that the deadline is strict | To explain how long the form takes | To describe the length of the interview | To joke about a printing mistake | The committee does not accept late applications.

@ann 2 | Garden restoration
N: Good morning. Some of you may have been alarmed by the fences around the old garden. Don't be: we are not building another parking lot. The university has finally received a grant to restore the garden to its original 1890 design. For that, a dozen trees have to come out, because they were planted much later and have damaged the underground water channels. We'll be planting thirty new ones. Volunteers are welcome from April, once the heavy machinery has gone.
? inference | What did some people probably fear? | That the garden would be replaced by parking | That volunteers would not be paid | That the grant would be refused | That the garden was too old and dangerous to visit | "We are not building another parking lot."
? detail | Why will some trees be removed? | They were not part of the original garden and cause damage. | They are more than a hundred years old and could fall down. | They block the view of the building. | They are in the way of volunteers. | Planted later, they damaged the channels.

@talk 1 | Why we forget names
N: Have you ever been introduced to someone and forgotten the name ten seconds later? Don't worry: it's not a sign of a bad memory. Psychologists have an explanation called the baker effect. In one experiment, people were shown photographs of faces. One group was told that a man's name was Baker. The other group was told that he was a baker, someone who makes bread. Later, far more people remembered the job than the name. Why? Because the word baker, as a job, brings up all sorts of images: warm bread, a white hat, the smell of a kitchen. Those connections give your memory something to hold on to. A name, on the other hand, is just a sound. It isn't linked to anything. So, if you want to remember a name, create a link yourself. If you meet a woman called Rose, imagine her holding a flower. It feels silly, but the sillier the picture, the better it works.
? main | What is the talk mainly about? | Why names are difficult to remember | How bakers learn their job | How to take better photographs | Why older people lose their memory | The baker effect explains it.
? detail | What did the experiment show? | A job was remembered better than a name. | Faces were remembered better than jobs. | Names were easier to recall after ten seconds. | Bakers had better memories than others. | Far more people remembered the job.
? purpose | Why does the speaker mention warm bread and a white hat? | To give examples of mental connections | To describe the people in the photographs | To explain how bread is made | To make the listeners hungry | These images help memory.
? inference | What would the speaker probably advise? | Linking a new name to a strange image | Writing down every name | Repeating a name ten times | Asking people about their jobs and hobbies | "The sillier the picture, the better it works."

@talk 1 | Desert ants
N: Today, let's look at a remarkable navigator, the desert ant. This ant lives in the Sahara, where the ground can reach sixty degrees. It leaves its nest to look for food, wandering left and right, sometimes for hundreds of meters. But once it finds something, it runs home in a straight line. How does it know the way? Most ants follow scent trails, but in such heat, a scent disappears almost at once. Researchers discovered that desert ants use the position of the sun to know their direction. That tells them where to go, but not how far. To test this, scientists changed the length of the ants' legs. They attached tiny stilts to some of them. Those ants walked too far and missed the nest. Ants with shortened legs stopped too early. The conclusion? They count their steps. So this tiny insect carries both a compass and a step counter in a brain smaller than a grain of sand.
? main | What question does the talk answer? | How desert ants find their way home | Why desert ants have long legs | What desert ants eat in the Sahara | How ants build their nests | It explains their navigation.
? detail | Why can't desert ants rely on scent? | It vanishes quickly in the heat. | It attracts their enemies. | The wind mixes it with sand. | They cannot smell. | In such heat, scent disappears almost at once.
? purpose | Why does the speaker mention stilts? | To explain how scientists showed that ants count steps | To describe a danger that ants face | To compare ants with other insects | To show that ants can carry objects heavier than themselves | Longer legs made them walk too far.
? inference | What would probably happen to a desert ant if it could not see the sky? | It would not know which direction to take. | It would stop counting its steps. | It would follow the scent of other ants. | It would run home faster. | Direction comes from the sun.

@talk 1 | The first vending machine
N: When do you think the first vending machine was invented? The 1950s? The 1880s? Actually, you need to go back about two thousand years, to Egypt. An engineer called Hero of Alexandria designed a machine that sold holy water in temples. A visitor dropped a coin into a slot. The coin fell onto a small metal plate, and its weight pushed the plate down. This opened a valve, and water flowed out. When the coin slid off, the plate moved back up, and the water stopped. Why did the temples want such a machine? Well, visitors were taking more holy water than they had paid for. The machine solved the problem. After that, the idea was forgotten for centuries. It returned in London in the early 1880s, in a machine that sold postcards. What I find interesting is that the reason was much the same: to sell something day or night, without having to trust the customer or pay an employee.
? main | What is the talk mainly about? | The surprising origin of a familiar machine | The history of temples in Egypt | The way postcards were made and sold in London | The decline of vending machines | Its origin two thousand years ago.
? detail | What caused the water to flow out of the machine? | The weight of a coin | The visitor's hand | The heat of the sun | A temple employee | The coin pushed the plate down.
? detail | Why did temples want the machine? | People were taking too much water. | Water was becoming scarce. | Employees were too expensive. | Coins were too heavy to carry. | They took more than they had paid for.
? inference | What does the speaker suggest about the machines in Egypt and London? | They were created for similar reasons. | They were designed by the same person. | They used the same coins. | They both failed quickly. | "The reason was much the same."

@talk 1 | Color and taste
N: We tend to think that taste happens on the tongue, but your eyes have a lot to do with it. In a well-known study, researchers gave wine students a glass of white wine that had been colored red with a dye that had no taste. The students described it with words normally used for red wine, such as cherry and spice. Nobody noticed the trick. And it isn't only wine. Hot chocolate seems sweeter in an orange cup than in a white one. Strawberry dessert tastes sweeter on a white plate than on a black one. What's going on? The brain uses past experience to predict a taste before the food reaches your mouth. If the color says red, the brain gets ready for red. Food companies know this very well. When one company changed the color of its can from red to white, customers complained that the drink itself had changed. The recipe was exactly the same.
? main | What is the main idea of the talk? | What we see influences what we taste. | Wine students need better training. | Food companies often change their recipes. | Sweet food should be served on white plates. | Sight shapes taste.
? detail | What did the wine students fail to notice? | That the wine was really white | That the glass was orange | That the wine had no alcohol | That the wine was very old | White wine colored red.
? detail | According to the speaker, how does the brain affect taste? | It predicts it on the basis of experience. | It slows down the tongue. | It ignores information that comes from the eyes. | It prefers unusual colors. | It predicts a taste before the food arrives.
? purpose | Why does the speaker mention the change of can? | To show that color can change how a product is perceived | To explain why the recipe was improved by the company | To suggest that white cans are cheaper | To criticize dishonest companies | Same recipe, but customers noticed a change.

@talk 1 | Walking and thinking
N: Many famous thinkers were walkers. Charles Darwin had a path behind his house that he called his thinking path, and he walked it every day. Is there any science behind this habit? It seems so. In 2014, researchers at Stanford University asked people to invent new uses for ordinary objects, such as a button or a tire. They did it first sitting down and then walking. On average, creative answers increased by about sixty percent when they walked. Now, you might think that the fresh air was responsible. But no: walking indoors on a machine, facing a blank wall, worked nearly as well. So it's the movement that counts. There is a limit, though. For problems with a single correct answer, walking did not help, and people even did slightly worse. In other words, take a walk when you need ideas, but sit down when you need to check your calculations.
? main | What is the talk mainly about? | The link between walking and creativity | The daily life and discoveries of Charles Darwin | The benefits of fresh air | The best way to do calculations | Walking increases creative answers.
? detail | What did walking indoors show? | The effect did not depend on being outside. | People disliked facing a wall. | Machines are better than paths. | Creativity decreased without fresh air. | It worked nearly as well.
? purpose | Why does the speaker mention Darwin? | To introduce the topic with a famous example | To prove that all great scientists walk every day | To describe the Stanford study | To explain a theory of evolution | A thinker who walked every day.
? inference | Which task would the speaker recommend doing while seated? | Checking a list of figures | Inventing a title for a story | Finding ideas for a party | Imagining a new product | Walking did not help problems with one correct answer.

@talk 2 | The tulip bubble
N: You've probably heard the story of tulip mania. In the 1630s, the Dutch supposedly went mad for tulips. A single bulb cost as much as a house, everybody from nobles to servants was buying, and when prices crashed in 1637, the whole economy was ruined. It's a wonderful story, and it's told every time there's a financial bubble. There's only one problem: most of it isn't true. When the historian Anne Goldgar went through the archives, she found that the trade was limited to a fairly small group of wealthy merchants. She identified only thirty-seven people who had paid more than three hundred guilders for a bulb. And as for the ruin, she couldn't find a single person who went bankrupt because of tulips. So where does the legend come from? Largely from pamphlets printed at the time to make fun of greedy people, and later repeated as fact by a Scottish writer in 1841. The prices did rise and fall sharply. But the disaster was mostly moral, not economic.
? main | What is the speaker's main point? | A famous story has been greatly exaggerated. | The Dutch economy collapsed in 1637. | Tulips are a poor investment. | Financial bubbles always follow the same pattern. | "Most of it isn't true."
? detail | What did Anne Goldgar's research show? | Only a small group took part in the trade. | Servants and workers bought most of the bulbs. | Prices never fell. | Many merchants went bankrupt. | A fairly small group of wealthy merchants.
? purpose | Why does the speaker mention pamphlets? | To explain how the legend began | To show how tulips were advertised | To prove that merchants were greedy | To describe the work of a historian | They made fun of greedy people and were later taken as fact.
? inference | What does the speaker imply about the Scottish writer? | He did not check his sources carefully. | He lost money in the crash. | He was the first to study the archives. | He defended the Dutch merchants. | He repeated jokes as fact.

@talk 2 | How trees share
N: Imagine a forest. You see separate trees, competing for light. But below the ground, something quite different is going on. The roots of most trees are connected to fungi, tiny threads that spread through the soil. The arrangement is a trade: the fungi bring the tree water and minerals, and the tree pays them in sugar. In the 1990s, the ecologist Suzanne Simard showed that carbon could move from one tree to another, apparently through this network. Birch trees in the sun were sending carbon to young firs in the shade. The press loved it. They called it the wood wide web, and soon there were books about mother trees feeding their children. Now, let's be careful here. More recent reviews point out that we don't really know how much carbon travels this way, or whether it makes any difference to the tree that receives it. Some of it may simply pass through the soil. So the network exists, no question. Whether the forest is generous is another matter.
? main | What is the speaker's overall view? | The network is real, but its role has been overstated. | Trees deliberately feed their offspring. | Fungi are harmful to most forests. | Simard's experiments were interesting, but never published. | "Let's be careful here."
? detail | What do fungi receive from trees? | Sugar | Water | Minerals | Light | The tree pays them in sugar.
? inference | What does the speaker mean by "Whether the forest is generous is another matter"? | There is no clear evidence that trees help each other on purpose. | Forests produce less carbon than expected. | People should be more generous toward forests and those who work there. | Birch trees are more useful than firs. | The benefit for the receiving tree is uncertain.
? purpose | Why does the speaker mention the press? | To show how a finding was turned into an attractive story | To recommend several books | To explain who paid for the research and the publication | To criticize Simard's methods | It presents the popular version before correcting it.

@talk 2 | The cost of being early
N: In business, we admire pioneers. The first company into a market, we assume, takes the prize. There's even a name for it: first-mover advantage. But when researchers followed five hundred brands in fifty product categories, they found something awkward. Almost half of the pioneers failed. And among those that survived, the average market share was surprisingly low. The companies that ended up dominating typically arrived years later. Why would that be? Think about what the pioneer has to do. It has to explain to customers why they need something they've never seen. It pays for the mistakes. The later company watches, learns, and avoids them. The first commercially successful search engine wasn't Google, remember, and the first social network wasn't Facebook. So, does being first ever help? Yes, when customers find it hard to switch, or when you can protect your idea with a patent. Otherwise, it may be wiser to be second and better.
? main | What claim does the speaker question? | That the first company in a market has an advantage | That customers dislike changing brands | That patents protect new ideas | That large companies learn quickly from their mistakes | First-mover advantage.
? purpose | Why does the speaker mention Google and Facebook? | To give examples of later companies that succeeded | To show the importance of patents | To explain how search engines work and earn money | To name the pioneers that failed | They were not the first.
? detail | According to the speaker, when can it help to be first? | When it is difficult for customers to change | When the product is cheap | When there are many competitors | When customers already know the product | Or when a patent protects the idea.
? inference | What can be inferred about later companies? | They benefit from the experience of others. | They usually pay the pioneers for their ideas. | They rarely survive for long. | They need more patents. | "Watches, learns, and avoids them."

@talk 2 | Reading faces
N: For decades, textbooks told us that emotions are written on the face in a universal language. Show anyone, anywhere, a picture of a person with wide eyes and an open mouth, and they'll say fear. This idea goes back to Paul Ekman's famous studies in the 1960s. But look at how those studies were done. People were given a photograph and a short list of words to choose from. If your options are happy, angry, afraid and sad, you'll probably pick the one the researcher expects. More recently, a team visited the Trobriand Islands in the Pacific and simply asked people what they saw. Guess what? The gasping face, which we call fear, was generally understood as a threat, as anger. So does that mean that faces tell us nothing? Not at all. It means that we read them together with the situation, the voice and our own culture. That should make us rather cautious about software that claims to detect emotions at airports or in job interviews.
? main | What is the talk mainly about? | Doubts about whether facial expressions are universal | The customs of people who live on the Trobriand Islands | How to hide emotions in an interview | The best software for reading faces | It questions Ekman's view.
? detail | What was the weakness of the early studies? | People had to choose from a list of words. | Too few people were interviewed. | The photographs were unclear. | The researchers visited only islands. | The list led people to the expected answer.
? detail | How did many Trobriand Islanders interpret the gasping face? | As a threatening expression | As a sign of fear | As a sign of happiness | As a meaningless expression | "As a threat, as anger."
? inference | What is the speaker's attitude toward emotion-detecting software? | Skeptical | Enthusiastic | Indifferent | Amused | "That should make us rather cautious."

@talk 2 | Concrete, ancient and modern
N: Here's a puzzle. Modern concrete, exposed to seawater, often begins to crumble within fifty years. Yet Roman harbors, built two thousand years ago, are still standing in the Mediterranean. Did the Romans simply have better luck? No, they had a different recipe. They mixed lime with volcanic ash, and when seawater entered the concrete, it reacted with the ash to form new crystals. These filled the cracks. So the very thing that destroys our concrete made theirs stronger. Then, in 2023, another piece fell into place. Small white lumps in Roman concrete, long dismissed as a sign of careless mixing, turned out to be reserves of lime. When a crack appears and water gets in, the lime dissolves, moves into the crack and hardens again. In effect, the material repairs itself. Before you rush off to copy it, a word of caution. Roman concrete hardens slowly and is weaker at first. You wouldn't want it in a skyscraper. But for sea walls, it may well be the past that saves the future.
? main | What does the talk mainly explain? | Why Roman concrete has lasted so long | Why skyscrapers need volcanic ash | How Roman harbors were used | How to mix modern concrete | Its recipe and self-repair.
? detail | What was once believed about the white lumps? | They were the result of poor work. | They were added for decoration. | They came from seashells. | They made the concrete weaker over time. | "Long dismissed as a sign of careless mixing."
? inference | What effect does seawater have on Roman concrete? | It strengthens it. | It turns it white. | It slowly dissolves it. | It has no effect. | What destroys ours made theirs stronger.
? inference | For which project would the speaker recommend a Roman-style recipe? | A wall that protects a coast | A tower with eighty floors | A bridge that is needed next week | A temporary stage | "For sea walls, it may well be the past that saves the future."
`);
