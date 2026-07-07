/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum GameState {
  START = "START",
  LIVING_ROOM = "LIVING_ROOM", // Stage 1: Living Room (Math Puzzle)
  KITCHEN = "KITCHEN",         // Stage 2: Kitchen (Multiple Choice)
  BEDROOM_1 = "BEDROOM_1",     // Stage 3: Bedroom Part 1 (Ordering Routine)
  BEDROOM_2 = "BEDROOM_2",     // Stage 4: Bedroom Part 2 (Word Input)
  WAREHOUSE = "WAREHOUSE",     // Stage 5: Warehouse (Hiding Choice)
  ENDING_GOOD = "ENDING_GOOD", // Good Ending
  ENDING_BAD = "ENDING_BAD",   // Bad Ending
}

export interface PuzzleHint {
  text: string;
  isUnlocked: boolean;
}

export interface StageInfo {
  id: GameState;
  name: string;
  title: string;
  description: string;
  hint: string;
}

export const STAGES_FLOW: StageInfo[] = [
  {
    id: GameState.LIVING_ROOM,
    name: "거실",
    title: "1단계: 거실의 비밀 번호",
    description: "테이블 위에 낡은 종이 한 장과 굳게 잠긴 서랍장이 있습니다. 종이에는 이상한 수식이 적혀 있습니다. 비밀번호를 풀어 서랍장에서 열쇠를 꺼내세요!",
    hint: "사칙연산은 곱셈(×)을 덧셈(+)보다 먼저 계산해야 해요! 즉, 2 + (3 × 2)가 됩니다."
  },
  {
    id: GameState.KITCHEN,
    name: "주방",
    title: "2단계: 맛있는 냄새가 나는 주방",
    description: "주방으로 향하는 문을 열었지만 다음 방으로 가려면 주방을 지키고 있는 로봇 밥솥의 질문에 답해야 합니다. 배고픈 고양이가 무엇을 좋아하는지 알아맞혀 볼까요?",
    hint: "고양이는 생선 뼈나 촉촉한 물고기 반찬을 아주아주 좋아한답니다! 보기 중에서 골라보세요."
  },
  {
    id: GameState.BEDROOM_1,
    name: "침실 (일과)",
    title: "3단계: 침실의 알람 시계 (1)",
    description: "침실에 들어왔습니다. 다음 단서를 얻으려면 침대 머리맡에 흩어진 일과 카드들을 시간 순서대로 바르게 정렬해야 합니다. 아침에 일어나서 밤에 잘 때까지, 보통 어떤 순서로 하루를 시작할까요?",
    hint: "아침에 가장 먼저 하는 일은 눈을 뜨는 것이에요. 그 다음 깨끗하게 씻고, 영양 만점 식사를 한답니다. [일어나기 ➡️ 세수하기 ➡️ 아침 먹기] 순서로 눌러보세요!"
  },
  {
    id: GameState.BEDROOM_2,
    name: "침실 (암호)",
    title: "4단계: 일기장의 열쇠 (2)",
    description: "카드를 맞췄더니 서랍이 열리면서 고양이 일기장이 나타났습니다! 하지만 일기장에는 귀여운 글씨로 자물쇠 퀴즈가 적혀 있네요. 고양이의 대표적인 울음소리를 적어 일기장을 여세요!",
    hint: "고양이는 기분 좋을 때나 집사를 부를 때 '야옹~' 하고 울어요. 정확히 두 글자 '야옹'을 입력해 보세요."
  },
  {
    id: GameState.WAREHOUSE,
    name: "창고",
    title: "5단계: 마지막 창고의 수수께끼",
    description: "드디어 마지막 창고까지 도달했습니다! 먼지가 가득한 곳에서 바스락 소리가 들립니다. 고양이 코코는 대체 어디에 숨었을까요? 잘못 고르면 코코가 깜짝 놀라 영영 도망칠지도 모릅니다. 신중하게 선택하세요!",
    hint: "침실을 조사하다 보면 고양이는 구석지고 따뜻하며 어두운 곳을 좋아한다는 사실을 알 수 있습니다. 바로 '침대 밑'일 확률이 높아요!"
  }
];
