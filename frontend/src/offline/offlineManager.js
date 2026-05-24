import {
  saveOfflineData,
  getOfflineData
} from "./storage";

// DOWNLOAD CHAPTER FOR OFFLINE USE
export const cacheChapter = (chapterData) => {

  saveOfflineData(
    "chapters",
    chapterData
  );
};

// GET OFFLINE CHAPTERS
export const getCachedChapters = () => {

  return getOfflineData("chapters") || [];
};

// SAVE LESSON
export const cacheLesson = (lesson) => {

  saveOfflineData(
    "lessons",
    lesson
  );
};