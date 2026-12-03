import banner from '../assets/pic03.jpg';

const NOTES = [
  {
    date: '2024/03/27(수)',
    body: '포도 환산기 이용 시 캐릭터 정보를 실시간으로 조회하도록 변경했습니다.',
  },
  {
    date: '2024/03/29(금)',
    body: (
      <>
        페이지를 전반적으로 리뉴얼하는 작업을 진행했습니다.
        <br />
        <span className="sky">+ 데스크탑 환경에서 더욱 쾌적하게 이용할 수 있습니다.</span>
      </>
    ),
  },
  {
    date: '2024/05/20(월)',
    body: '망고 환산기가 추가되었습니다.',
  },
  {
    date: '2025/11/07(금)',
    body: '망고 환산기가 제거되고, 최신 전투력 트렌드를 반영한 과자 환산기가 추가되었습니다.',
  },
  {
    date: '2026/06/22(금)',
    body: '과자 환산기가 제거되고, 콩 환산기가 추가되었습니다.',
  },
  {
    date: '2026/12/02(수)',
    isNew: true,
    body: '페이지 리뉴얼과 최적화 작업, 일부 보안 이슈를 안정화하는 작업을 진행했습니다.',
  },
];

// 스크롤 목록이라 최신 패치가 맨 위에 오도록 뒤집어서 보여준다.
const LATEST_FIRST = [...NOTES].reverse();

export default function PatchNotes() {
  return (
    <>
      <div className="banner">
        <img src={banner} alt="" />
      </div>
      <div className="scroll">
        <ol className="timeline">
          {LATEST_FIRST.map(({ date, body, isNew }) => (
            <li key={date}>
              <span className="date">
                {date}
                {isNew && <span className="new">★ NEW!</span>}
              </span>
              <span className="note">{body}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
