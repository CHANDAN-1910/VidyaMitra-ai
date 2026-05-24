const translateText = (
  text,
  language
) => {

  const translations = {

    te: "తెలుగు మోడ్",

    hi: "हिंदी मोड",

    en: text

  };

  return (
    translations[language] ||
    text
  );

};

module.exports =
  translateText;