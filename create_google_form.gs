function createQuestionnaire() {
  try {
    var form = FormApp.create("Self-Improvement Content & Real Life — Research Survey");

    form.setDescription(
      "Academic research project by Daniele Canzi, 5A — Liceo G. Parini, Barzanò.\n" +
      "All responses are completely anonymous.\n\n" +
      "This survey explores how motivational and self-improvement content on social " +
      "media (fitness, productivity, success, hustle culture) affects how you feel " +
      "about yourself — and whether it actually changes your daily life."
    );

    form.setConfirmationMessage(
      "Thank you for participating.\n" +
      "Your responses are anonymous and used only for this school research project.\n" +
      "— Daniele Canzi, 5A | Liceo G. Parini, Barzanò"
    );

    form.setCollectEmail(false);
    form.setAllowResponseEdits(false);
    form.setLimitOneResponsePerUser(false);

    // --- SECTION HEADER: Part 1 ---
    form.addSectionHeaderItem()
      .setTitle("Part 1 — About You")
      .setHelpText("All responses are anonymous. \nUsed only for a school research project.");

    // Q1
    form.addMultipleChoiceItem()
      .setTitle("How old are you?")
      .setChoiceValues(["14", "15", "16", "17", "18", "19 or older"])
      .setRequired(true);

    // Q2
    form.addMultipleChoiceItem()
      .setTitle("Gender")
      .setChoiceValues(["Male", "Female", "Non-binary / other", "Prefer not to say"])
      .setRequired(true);

    // Q3
    form.addMultipleChoiceItem()
      .setTitle("Which school year are you in?")
      .setChoiceValues([
        "1st year", "2nd year", "3rd year", "4th year",
        "5th year", "No longer in high school"
      ])
      .setRequired(true);

    // --- SECTION HEADER: Part 2 ---
    form.addSectionHeaderItem()
      .setTitle("Part 2 — Your Social Media Habits")
      .setHelpText("");

    // Q4
    form.addMultipleChoiceItem()
      .setTitle("How much time do you spend on Instagram or TikTok per day on average?")
      .setChoiceValues([
        "Less than 30 minutes",
        "30 min – 1 hour",
        "1–2 hours",
        "2–3 hours",
        "More than 3 hours"
      ])
      .setRequired(true);

    // Q5
    form.addMultipleChoiceItem()
      .setTitle(
        "How often do you come across self-improvement or motivational content " +
        "while scrolling? (fitness, productivity, morning routines, hustle culture, " +
        "life advice, 'that girl', success stories)"
      )
      .setChoiceValues([
        "Almost every time I open the app",
        "Often",
        "Sometimes",
        "Rarely",
        "Almost never"
      ])
      .setRequired(true);

    // Q6
    form.addMultipleChoiceItem()
      .setTitle(
        "Do you actively seek out self-improvement content, or do you mostly " +
        "encounter it through the algorithm?"
      )
      .setChoiceValues([
        "I actively seek it out",
        "Mix of both",
        "It mostly finds me through the algorithm",
        "I don't really watch this type of content"
      ])
      .setRequired(true);

    // Q7
    form.addMultipleChoiceItem()
      .setTitle(
        "Which type of self-improvement content do you consume most? " +
        "(choose the closest)"
      )
      .setChoiceValues([
        "Fitness / body transformation",
        "Productivity / study routines",
        "Mental health / mindset",
        "Financial success / hustle culture",
        "Aesthetic lifestyle ('that girl', morning routines)",
        "I don't watch self-improvement content"
      ])
      .setRequired(true);

    // --- SECTION HEADER: Part 3 ---
    form.addSectionHeaderItem()
      .setTitle("Part 3 — How It Makes You Feel")
      .setHelpText(
        "These questions are about your honest emotional reactions. " +
        "There are no right or wrong answers."
      );

    // Q8
    form.addScaleItem()
      .setTitle(
        "After watching self-improvement content, I usually feel motivated " +
        "and ready to change something in my life."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q9
    form.addScaleItem()
      .setTitle(
        "After watching self-improvement content, I often feel like I am " +
        "not doing enough or falling behind."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q10
    form.addScaleItem()
      .setTitle(
        "Watching other people's routines and achievements makes me feel " +
        "guilty about how I spend my own time."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q11
    form.addScaleItem()
      .setTitle(
        "I am aware that most self-improvement content is curated and " +
        "does not reflect real life — but it still affects how I feel " +
        "about myself."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q12
    form.addParagraphTextItem()
      .setTitle(
        "Describe a specific moment when self-improvement or motivational " +
        "content made you feel strongly — either inspired or inadequate. " +
        "What did you see, and what did you feel?"
      )
      .setHelpText("Be as specific as possible — describe the content and your reaction.")
      .setRequired(true);

    // --- SECTION HEADER: Part 4 ---
    form.addSectionHeaderItem()
      .setTitle("Part 4 — Does It Actually Change Your Behavior?")
      .setHelpText(
        "This is the core of the research. We want to know whether " +
        "what you consume online actually affects what you do in real life."
      );

    // Q13
    form.addMultipleChoiceItem()
      .setTitle(
        "After watching self-improvement content, how often do you actually " +
        "change something in your daily routine or behavior?"
      )
      .setChoiceValues(["Almost always", "Often", "Sometimes", "Rarely", "Never"])
      .setRequired(true);

    // Q14
    form.addParagraphTextItem()
      .setTitle(
        "Describe the most concrete thing you have ever done in real life " +
        "as a direct result of self-improvement content you saw online. " +
        "What did you watch, and what did you actually do?"
      )
      .setHelpText("If nothing comes to mind, write 'nothing concrete' and explain why.")
      .setRequired(true);

    // Q15
    form.addScaleItem()
      .setTitle(
        "The gap between who I see in self-improvement content and who " +
        "I am in real life makes me want to act — not just watch more content."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q16
    form.addMultipleChoiceItem()
      .setTitle(
        "When you feel motivated by self-improvement content but don't " +
        "follow through, what is the main reason?"
      )
      .setChoiceValues([
        "I forget about it quickly",
        "It feels too overwhelming to start",
        "I don't know where to begin",
        "I feel like I'm already too behind to catch up",
        "I usually do follow through",
        "Other"
      ])
      .setRequired(true);

    // Q17
    form.addParagraphTextItem()
      .setTitle(
        "Has consuming self-improvement content ever made you feel worse " +
        "about yourself in the long run — even if it felt motivating in " +
        "the moment? Describe what happened."
      )
      .setHelpText("Be honest — this is the most important question in the survey.")
      .setRequired(true);

    // Q18
    form.addScaleItem()
      .setTitle(
        "Overall, self-improvement content on social media has made my " +
        "daily life better in a concrete, measurable way."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // --- SECTION HEADER: Part 5 ---
    form.addSectionHeaderItem()
      .setTitle("Part 5 — Final Reflections")
      .setHelpText("");

    // Q19
    form.addMultipleChoiceItem()
      .setTitle(
        "If you had to summarize the effect of self-improvement content " +
        "on your real life, which is closest to your experience?"
      )
      .setChoiceValues([
        "It genuinely motivates me and I act on it regularly",
        "It motivates me in the moment but rarely leads to real change",
        "It makes me feel bad more than it helps me",
        "It has no real effect on me either way",
        "It is a mix — sometimes helpful, sometimes harmful"
      ])
      .setRequired(true);

    // Q20
    form.addParagraphTextItem()
      .setTitle(
        "Final open question: in your own words, do you think " +
        "self-improvement content on social media makes young people " +
        "more ambitious and capable — or does it mostly create pressure, " +
        "anxiety, and the illusion of change without real action?"
      )
      .setHelpText("Write freely. Your perspective is the data.")
      .setRequired(true);

    Logger.log("Edit URL: " + form.getEditUrl());
    Logger.log("Published URL: " + form.getPublishedUrl());
    Logger.log("Shortened URL: " + form.getShortenedUrl());

  } catch (e) {
    Logger.log("Error: " + e.toString());
  }
}
