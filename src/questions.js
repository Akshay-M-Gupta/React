export const questions = [
  {q:'Which hook stores component state?',opts:['useEffect','useState','useRef','useContext'],answer:1,why:'useState stores state and schedules a render when it changes.'},
  {q:'Which method turns a list into React elements?',opts:['reduce','filter','map','join'],answer:2,why:'map transforms each item into an element.'},
  {q:'What does JSX represent?',opts:['A database','A CSS compiler','A network protocol','JavaScript syntax for UI elements'],answer:3,why:'JSX describes elements using markup-like syntax.'},
  {q:'What should a list key be?',opts:['Stable and unique among siblings','Always random','The same for every item','An HTML tag'],answer:0,why:'Stable identity helps React reconcile list items.'},
  {q:'Which HTTP method commonly fetches data?',opts:['DELETE','GET','PATCH','POST'],answer:1,why:'GET retrieves a resource without requesting mutation.'}
];
export function score(answers){return questions.reduce((n,q,i)=>n+(answers[i]===q.answer?1:0),0)}
