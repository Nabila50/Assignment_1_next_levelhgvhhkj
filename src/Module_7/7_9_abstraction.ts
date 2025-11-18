// OOP_ Object oriented Program

// two way
// 1. interfact 2. abstract class

// interface MediaPlayer{
//     play(): void;
//     pause(): void;
//     stop() : void;
// }

// class MusicPlayer implements MusicPlayer{
//     play(){
//         console.log('playing Music')
//     };
//     pause(){
//         console.log(' Musinc paused')
//     };
//     stop(){
//         console.log('Music stopped')
//     }
// };

// const NabilaPlayer = new MusicPlayer();
// NabilaPlayer.play();

abstract class MediaPlayer{
    abstract play(): void;
    abstract pause(): void;
    abstract stop(): void;
};

class  NabilaPlayer extends MediaPlayer{
    play(){
        console.log(`Playing Music............`);
    }
    pause(): void{
        console.log(`Music is Paused`);
    }
    stop(): void{
        console.log(`Music is Stopped--------------`);
    }
};
const NabilaPlayer1 = new NabilaPlayer()
NabilaPlayer1.play();