const score={
            wins:0,
            losses:0,
            ties:0
        }
        document.querySelector('.js-score').innerHTML=`Wins:${score.wins} Losses:${score.losses} Ties:${score.ties}`
        let result=''
        function playeGame(playerMove){
           
            let computerMove=genComputerMove();
            if(playerMove==='rock'){
                 if(computerMove==='rock'){
                    result='Tie'
                }else if(computerMove==='paper'){
                    result='You lose'
                }else if(computerMove==='scissors'){
                    result='You win'
                }

            } else if(playerMove==='paper'){
                if(computerMove==='rock'){
                result='You win'
                }else if(computerMove==='paper'){
                    result='Tie'
                }else if(computerMove==='scissors'){
                    result='You lose'
                }
                
            }else if(playerMove==='scissors'){
                if(computerMove==='rock'){
                    result='Tie'
                }else if(computerMove==='paper'){
                    result='You lose'
                }else if(computerMove==='scissors'){
                    result='You win'
                }
            }

            if(result==='You win'){
                score.wins+=1
            }else if(result==='You lose'){
                score.losses+=1
            }else if(result==='Tie'){
                score.ties+=1
            }
        document.querySelector('.js-score').innerHTML=`Wins:${score.wins} Losses:${score.losses} Ties:${score.ties}`

        document.querySelector('.js-result').innerHTML=`${result}`

        document.querySelector('.js-display').innerHTML=`You <img src="${playerMove}-emoji.png" alt="" class="move-icon"> Computer <img src="${computerMove}-emoji.png" alt="" class="move-icon">.`
        
        }
        function genComputerMove(){
            const randomNum=Math.floor(Math.random()*3)+1;
            let computerMove=''

            if(randomNum===1){
                computerMove='rock'
            }else if(randomNum===2){
                computerMove='paper'
            }else if(randomNum===3){
                computerMove='scissors'
            }
            return computerMove;

        }