// ============================================================
// COLOR NOTE:
// Google Forms does not expose a theme or color API through
// Apps Script. After running this script, open the generated
// form, click the palette icon, and apply:
//   Header background : pearl white  (#F8F8F5 or similar)
//   Primary accent     : teal blue   (#00838F or similar)
//   Secondary accent   : deep teal   (#00695C or similar)
// ============================================================

function createQuestionnaire() {
  try {

    var form = FormApp.create(
      "Self Improvement Content and Real Life, Research Survey"
    );

    form.setDescription(
      "Academic research project by Daniele Canzi, 5A, Liceo G. Parini, Barzano.\n" +
      "All responses are completely anonymous.\n\n" +
      "This survey explores how motivational and self improvement content on social " +
      "media (fitness, productivity, success, hustle culture) affects how you feel " +
      "about yourself and whether it actually changes your daily life."
    );

    form.setConfirmationMessage(
      "Thank you for participating.\n" +
      "Your responses are anonymous and used only for this school research project.\n" +
      "Daniele Canzi, 5A | Liceo G. Parini, Barzano"
    );

    form.setCollectEmail(false);
    form.setAllowResponseEdits(false);
    form.setLimitOneResponsePerUser(false);


    // ============================================================
    // PAGE 1: About You  (Q1 to Q3)
    // ============================================================

    form.addSectionHeaderItem()
      .setTitle("Part 1: About You")
      .setHelpText(
        "All responses are anonymous.\n" +
        "Used only for a school research project."
      );

    // Q1
    form.addMultipleChoiceItem()
      .setTitle("How old are you?")
      .setChoiceValues(["14", "15", "16", "17", "18", "19 or older"])
      .setRequired(true);

    // Q2
    form.addMultipleChoiceItem()
      .setTitle("What is your gender?")
      .setChoiceValues(["Male", "Female", "Non binary or other", "Prefer not to say"])
      .setRequired(true);

    // Q3
    form.addMultipleChoiceItem()
      .setTitle("Which school year are you currently in?")
      .setChoiceValues([
        "1st year",
        "2nd year",
        "3rd year",
        "4th year",
        "5th year",
        "No longer in high school"
      ])
      .setRequired(true);


    // ============================================================
    // PAGE 2: Social Media Habits  (Q4 to Q7)
    // ============================================================

    form.addPageBreakItem()
      .setTitle("Part 2: Your Social Media Habits")
      .setHelpText("");

    // Q4
    form.addMultipleChoiceItem()
      .setTitle(
        "How much time do you spend on Instagram or TikTok per day on average?"
      )
      .setChoiceValues([
        "Less than 30 minutes",
        "30 minutes to 1 hour",
        "1 to 2 hours",
        "2 to 3 hours",
        "More than 3 hours"
      ])
      .setRequired(true);

    // Q5
    form.addMultipleChoiceItem()
      .setTitle(
        "How often do you come across self improvement or motivational content " +
        "while scrolling? For example: fitness, productivity, morning routines, " +
        "hustle culture, life advice, that girl, success stories."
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
        "Do you actively seek out self improvement content, or do you mostly " +
        "encounter it through the algorithm?"
      )
      .setChoiceValues([
        "I actively seek it out",
        "Mix of both",
        "It mostly finds me through the algorithm",
        "I do not really watch this type of content"
      ])
      .setRequired(true);

    // Q7
    form.addMultipleChoiceItem()
      .setTitle(
        "Which type of self improvement content do you consume most? " +
        "Choose the option that is closest to your experience."
      )
      .setChoiceValues([
        "Fitness and body transformation",
        "Productivity and study routines",
        "Mental health and mindset",
        "Financial success and hustle culture",
        "Aesthetic lifestyle (that girl, morning routines)",
        "I do not watch self improvement content"
      ])
      .setRequired(true);


    // ============================================================
    // PAGE 3: How It Makes You Feel  (Q8 to Q12)
    // ============================================================

    form.addPageBreakItem()
      .setTitle("Part 3: How It Makes You Feel")
      .setHelpText(
        "These questions are about your honest emotional reactions. " +
        "There are no right or wrong answers."
      );

    // Q8
    form.addScaleItem()
      .setTitle(
        "After watching self improvement content, I usually feel motivated " +
        "and ready to change something in my life."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q9
    form.addScaleItem()
      .setTitle(
        "After watching self improvement content, I often feel like I am " +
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
        "I am aware that most self improvement content is curated and does not " +
        "reflect real life, but it still affects how I feel about myself."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q12
    form.addParagraphTextItem()
      .setTitle(
        "Describe a specific moment when self improvement or motivational content " +
        "made you feel strongly, either inspired or inadequate. " +
        "What did you see, and what did you feel?"
      )
      .setHelpText(
        "Be as specific as possible. Describe the content and your reaction."
      )
      .setRequired(true);


    // ============================================================
    // PAGE 4: Behavior and Final Reflections  (Q13 to Q20)
    // ============================================================

    form.addPageBreakItem()
      .setTitle("Part 4: Does It Actually Change Your Behavior?")
      .setHelpText(
        "This is the core of the research. We want to know whether " +
        "what you consume online actually affects what you do in real life."
      );

    // Q13
    form.addMultipleChoiceItem()
      .setTitle(
        "After watching self improvement content, how often do you actually " +
        "change something in your daily routine or behavior?"
      )
      .setChoiceValues(["Almost always", "Often", "Sometimes", "Rarely", "Never"])
      .setRequired(true);

    // Q14
    form.addParagraphTextItem()
      .setTitle(
        "Describe the most concrete thing you have ever done in real life " +
        "as a direct result of self improvement content you saw online. " +
        "What did you watch, and what did you actually do?"
      )
      .setHelpText(
        "If nothing comes to mind, write 'nothing concrete' and explain why."
      )
      .setRequired(true);

    // Q15
    form.addScaleItem()
      .setTitle(
        "The gap between who I see in self improvement content and who I am " +
        "in real life makes me want to act, not just watch more content."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q16
    form.addMultipleChoiceItem()
      .setTitle(
        "When you feel motivated by self improvement content but do not follow " +
        "through, what is the main reason?"
      )
      .setChoiceValues([
        "I forget about it quickly",
        "It feels too overwhelming to start",
        "I do not know where to begin",
        "I feel like I am already too behind to catch up",
        "I usually do follow through",
        "Other"
      ])
      .setRequired(true);

    // Q17
    form.addParagraphTextItem()
      .setTitle(
        "Has consuming self improvement content ever made you feel worse about " +
        "yourself in the long run, even if it felt motivating in the moment? " +
        "Describe what happened."
      )
      .setHelpText(
        "Be honest. This is the most important question in the survey."
      )
      .setRequired(true);

    // Q18
    form.addScaleItem()
      .setTitle(
        "Overall, self improvement content on social media has made my daily " +
        "life better in a concrete, measurable way."
      )
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Sub-section within page 4
    form.addSectionHeaderItem()
      .setTitle("Part 5: Final Reflections")
      .setHelpText("");

    // Q19
    form.addMultipleChoiceItem()
      .setTitle(
        "If you had to summarize the effect of self improvement content on " +
        "your real life, which option is closest to your experience?"
      )
      .setChoiceValues([
        "It genuinely motivates me and I act on it regularly",
        "It motivates me in the moment but rarely leads to real change",
        "It makes me feel bad more than it helps me",
        "It has no real effect on me either way",
        "It is a mix: sometimes helpful, sometimes harmful"
      ])
      .setRequired(true);

    // Q20
    form.addParagraphTextItem()
      .setTitle(
        "Final open question: in your own words, do you think self improvement " +
        "content on social media makes young people more ambitious and capable, " +
        "or does it mostly create pressure, anxiety, and the illusion of change " +
        "without real action?"
      )
      .setHelpText("Write freely. Your perspective is the data.")
      .setRequired(true);


    // ============================================================
    // URLs
    // ============================================================

    Logger.log("Edit URL      : " + form.getEditUrl());
    Logger.log("Published URL : " + form.getPublishedUrl());
    Logger.log("Shortened URL : " + form.getShortenedUrl());
    Logger.log(
      "COLOR REMINDER: Open the form, click the palette icon, and set " +
      "header to pearl white (#F8F8F5), primary accent to teal blue (#00838F), " +
      "secondary accent to deep teal green (#00695C)."
    );

  } catch (e) {
    Logger.log("Error: " + e.toString());
  }
}
