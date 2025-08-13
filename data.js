// Endpoint + بيانات القائمة
const ENDPOINT = 'https://script.google.com/macros/s/AKfycbyrRuWB8EisMMtzobvEXoF308XNNDekkk8KKs0ZQMW97F0ZagA7uE4qq4674zoLWN0/exec';

const categories = [
  {name:'المقبلات', cover:'cover-appetizers.jpg', items:[
    {id:'hummus', name:'حمص', price:10, img:'item-hummus.jpg'},
    {id:'tabbouleh', name:'تبولة', price:12, img:'item-tabbouleh.jpg'},
    {id:'baba', name:'بابا غنوج', price:11, img:'item-babaghanoush.jpg'},
    {id:'warak', name:'ورق عنب', price:14, img:'item-grapeleaves.jpg'}
  ]},
  {name:'المشاوي', cover:'cover-grill.jpg', items:[
    {id:'kebab', name:'كباب', price:25, img:'item-kebab.jpg'},
    {id:'shish', name:'شيش طاووق', price:22, img:'item-shish.jpg'},
    {id:'lamb', name:'لحم ضأن مشوي', price:35, img:'item-lamb.jpg'}
  ]},
  {name:'الطبخ الشرقي', cover:'cover-eastern.jpg', items:[
    {id:'kabsa', name:'كبسة', price:28, img:'item-kabsa.jpg'},
    {id:'mandi', name:'مندي', price:30, img:'item-mandi.jpg'}
  ]},
  {name:'الأطباق الغربية', cover:'cover-western.jpg', items:[
    {id:'steak', name:'ستيك لحم', price:55, img:'item-steak.jpg'},
    {id:'alfredo', name:'باستا ألفريدو', price:35, img:'item-alfredo.jpg'}
  ]},
  {name:'الفطائر', cover:'cover-pastry.jpg', items:[
    {id:'cheese-pie', name:'فطيرة جبن', price:8, img:'item-cheesepie.jpg'},
    {id:'zaatar-pie', name:'فطيرة زعتر', price:7, img:'item-zaatarpie.jpg'}
  ]},
  {name:'البيتزا', cover:'cover-pizza.jpg', items:[
    {id:'margherita', name:'بيتزا مارغريتا', price:20, img:'item-margherita.jpg'},
    {id:'pepperoni', name:'بيتزا بيبروني', price:25, img:'item-pepperoni.jpg'}
  ]},
  {name:'المشاريب', cover:'cover-drinks.jpg', items:[
    {id:'orange', name:'عصير برتقال طازج', price:10, img:'item-orangejuice.jpg'},
    {id:'mint-tea', name:'شاي نعناع', price:6, img:'item-minttea.jpg'}
  ]}
];
