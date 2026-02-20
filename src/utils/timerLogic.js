// دي وظيفة تقلل الوقت
export function decreaseTime(currentTime) {
    if (currentTime <= 1) {
      return 0
    }
  
    return currentTime - 1
  }
  