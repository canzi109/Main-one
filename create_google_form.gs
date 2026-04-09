function createQuestionnaire() {
  try {

    var form = FormApp.create("The Screen as a Stage \u2014 Instagram & Identity Research");
    form.setDescription("Academic research project by Daniele Canzi, 5A \u2014 Liceo G. Parini, Barz\u00e0n\u00f2.\nAll responses are completely anonymous and used only for this school research project.\n\nResearch question: Does the pressure from idealized content on Instagram push adolescents toward real-life action \u2014 or toward paralysis and avoidance?");
    form.setConfirmationMessage("Thank you for participating.\nYour responses are anonymous and will be used only for this school research project.\n\u2014 Daniele Canzi, 5A | Liceo G. Parini, Barz\u00e0n\u00f2");
    form.setCollectEmail(false);
    form.setAllowResponseEdits(false);
    form.setLimitOneResponsePerUser(false);

    // Section 1 header
    form.addSectionHeaderItem()
      .setTitle("Section 1 \u2014 About You")
      .setHelpText("All responses are completely anonymous.\nThis data is used only for this school research project.");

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
      .setChoiceValues(["1st year", "2nd year", "3rd year", "4th year", "5th year", "No longer in high school"])
      .setRequired(true);

    // Section 2 header
    form.addSectionHeaderItem()
      .setTitle("Section 2 \u2014 How You Use Instagram")
      .setHelpText("");

    // Q4
    form.addMultipleChoiceItem()
      .setTitle("How often do you post content on Instagram (posts, stories, reels)?")
      .setChoiceValues(["Multiple times a day", "Once a day", "A few times a week", "Rarely", "Never"])
      .setRequired(true);

    // Q5
    form.addMultipleChoiceItem()
      .setTitle("How much time do you usually spend editing or choosing content before posting?")
      .setChoiceValues(["Less than 5 minutes", "5\u201315 minutes", "15\u201330 minutes", "More than 30 minutes", "I don't post content"])
      .setRequired(true);

    // Q6
    form.addMultipleChoiceItem()
      .setTitle("Which best describes how you use Instagram?")
      .setChoiceValues([
        "Mostly scrolling and watching others (passive)",
        "Mix of posting and watching (balanced)",
        "I post more than I scroll (active)"
      ])
      .setRequired(true);

    // Q7
    form.addMultipleChoiceItem()
      .setTitle("How much time do you spend on Instagram per day on average?")
      .setChoiceValues(["Less than 30 min", "30 min \u2013 1 hour", "1\u20132 hours", "2\u20133 hours", "More than 3 hours"])
      .setRequired(true);

    // Section 3 header
    form.addSectionHeaderItem()
      .setTitle("Section 3 \u2014 The Stage")
      .setHelpText("These questions explore how you present yourself online vs. how you really are. There are no right or wrong answers.");

    // Q8
    form.addParagraphTextItem()
      .setTitle("Think about the last thing you posted on Instagram. What were you trying to communicate about yourself?")
      .setHelpText("Describe freely \u2014 there are no wrong answers.")
      .setRequired(true);

    // Q9
    form.addParagraphTextItem()
      .setTitle("Are there aspects of your life or your thoughts that you deliberately choose NOT to show on Instagram? If yes, why?")
      .setHelpText("What do you keep off-screen, and why?")
      .setRequired(true);

    // Q10
    form.addParagraphTextItem()
      .setTitle("How much do likes and comments matter to you? What do you feel when a post gets a lot of them \u2014 and when it gets very few?")
      .setHelpText("Describe your honest reaction.")
      .setRequired(true);

    // Section 4 header
    form.addSectionHeaderItem()
      .setTitle("Section 4 \u2014 Pressure & Real Life")
      .setHelpText("This is the core of the research. We want to understand whether the pressure you feel on social media pushes you to act \u2014 or holds you back.");

    // Q11
    form.addScaleItem()
      .setTitle("Seeing other people\u2019s Instagram profiles often makes me feel behind in life.")
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q12
    form.addScaleItem()
      .setTitle("Seeing successful profiles on Instagram motivates me to work harder in real life.")
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q13
    form.addScaleItem()
      .setTitle("The pressure I feel from social media sometimes makes me procrastinate instead of taking action.")
      .setBounds(1, 5)
      .setLabels("Strongly disagree", "Strongly agree")
      .setRequired(true);

    // Q14
    form.addMultipleChoiceItem()
      .setTitle("After seeing an inspiring profile on Instagram, have you ever done something concrete as a result? (starting a project, developing a new interest, changing a habit, etc.)")
      .setChoiceValues(["Yes, often", "Sometimes", "Rarely", "Never"])
      .setRequired(true);

    // Q14b
    form.addParagraphTextItem()
      .setTitle("If you answered anything other than \u2018Never\u2019 above: can you describe a concrete example of what you did?")
      .setHelpText("(Optional \u2014 skip if you answered \u2018Never\u2019 to the previous question)")
      .setRequired(false);

    // Q15
    form.addParagraphTextItem()
      .setTitle("Has it ever happened that something you saw on social media motivated you, but then you didn\u2019t actually do anything? What got in the way?")
      .setHelpText("Describe what happened and what stopped you.")
      .setRequired(true);

    // Q16
    form.addMultipleChoiceItem()
      .setTitle("In one word or short phrase: is the pressure you feel from social media more of an energy source or a weight for you?")
      .setChoiceValues(["Energy", "Weight", "Both", "Neither"])
      .setRequired(true);

    // Q16b
    form.addParagraphTextItem()
      .setTitle("Want to add anything else? Any final thoughts?")
      .setHelpText("(Optional)")
      .setRequired(false);

    // Log URLs at the end
    Logger.log("SUCCESS");
    Logger.log("Edit URL: " + form.getEditUrl());
    Logger.log("Published URL: " + form.getPublishedUrl());
    Logger.log("Shortened URL: " + form.getShortenedUrl());

  } catch(e) {
    Logger.log("ERROR: " + e.toString());
  }
}
