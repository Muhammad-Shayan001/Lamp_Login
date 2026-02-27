
export enum AppStage {
  INTRO = 'INTRO',
  LOADING = 'LOADING',
  COUNTDOWN = 'COUNTDOWN',
  GIFT = 'GIFT',
  CELEBRATE_TRIGGER = 'CELEBRATE_TRIGGER',
  MAIN_CARD = 'MAIN_CARD',
  MESSAGES = 'MESSAGES',
  MOMENTS = 'MOMENTS',
  LETTER = 'LETTER',
  PROPOSAL = 'PROPOSAL',
  WISHLIST = 'WISHLIST'
}

export interface BirthdayWish {
  title: string;
  message: string;
  closing: string;
}

export interface SpecialMessage {
  id: number;
  text: string;
  icon: string;
}
