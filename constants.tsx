
import { Book, Drink } from './types';

export const BOOKS: Book[] = [
  {
    id: 'b1',
    title: '月亮与六便士',
    author: '威廉·萨默塞特·毛姆',
    price: 45,
    cover: 'https://picsum.photos/seed/book1/400/600',
    category: '经典文学',
    description: '一个追求艺术梦想而抛弃一切的故事。'
  },
  {
    id: 'b2',
    title: '小王子',
    author: '安托万·德·圣-埃克苏佩里',
    price: 38,
    cover: 'https://picsum.photos/seed/book2/400/600',
    category: '儿童文学/哲学',
    description: '每个大人都曾是孩子，虽然很少有人记得。'
  },
  {
    id: 'b3',
    title: '海边的卡夫卡',
    author: '村上春树',
    price: 52,
    cover: 'https://picsum.photos/seed/book3/400/600',
    category: '当代小说',
    description: '跨越现实与虚幻的奇妙旅程。'
  },
  {
    id: 'b4',
    title: '生活在别处',
    author: '米兰·昆德拉',
    price: 48,
    cover: 'https://picsum.photos/seed/book4/400/600',
    category: '经典文学',
    description: '诗意的青春与残酷的现实。'
  }
];

export const DRINKS: Drink[] = [
  {
    id: 'd1',
    name: '桂花拿铁',
    price: 32,
    image: 'https://picsum.photos/seed/coffee1/400/400',
    category: '招牌特调',
    description: '清幽桂花香与香醇咖啡的完美平衡。'
  },
  {
    id: 'd2',
    name: 'Dirty 脏咖啡',
    price: 28,
    image: 'https://picsum.photos/seed/coffee2/400/400',
    category: '经典意式',
    description: '冷热交织的极致口感。'
  },
  {
    id: 'd3',
    name: '手冲：耶加雪菲',
    price: 45,
    image: 'https://picsum.photos/seed/coffee3/400/400',
    category: '精品手冲',
    description: '明亮的花果香气，清凉的酸质。'
  },
  {
    id: 'd4',
    name: '燕麦奶抹茶',
    price: 30,
    image: 'https://picsum.photos/seed/coffee4/400/400',
    category: '非咖啡类',
    description: '细腻的抹茶与燕麦奶的纯净碰撞。'
  }
];
