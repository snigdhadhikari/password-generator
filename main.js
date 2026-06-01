const lengthSlider=document.querySelector('.pass-length input'),
options=document.querySelectorAll('.option input'),
copy_icon=document.querySelector('.input_class span'),
password_input=document.querySelector('.input_class input'),
password_indicator=document.querySelector('.pass-indicator'),
generate_btn=document.querySelector('.generate-btn');

const characters={
    lowercase:"abcdefghijklmnopqrstuvwxyz",
    uppercase:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    numbers:"0123456789",
    symbols:"!@#$%&*"

}

const generate_password = () =>{
    let static_password='',
    random_password='',
    exclude_duplicate=false,
    pass_length=lengthSlider.value;
    options.forEach(option=>{
        if(option.checked){
            if(option.id != 'duplicates' && option.id != 'spaces'){
                //adding particular key value from character object to static password
                static_password+=characters[option.id];

            }
            else if(option.id == "spaces"){
                static_password+=" ${static_password}  ";
                
            }
            else{
                exclude_duplicate=true;
            }
        }
    });
    for(let i =0;i<pass_length;i++ ){
        //create random character from static password
        let random_char=static_password[Math.floor(Math.random()*static_password.length)];
        
        if(exclude_duplicate){
            //if random password does not contain the current random character or random character is equal to " " then add random character to random password else decrement i by -1
            if(!random_password.includes(random_char) || (random_char==" ")){
                random_password+=random_char;
            } 
            else{
                i-=1;
            } 
        }
        else{
            random_password+=random_char;
            
        }
    } 
    
password_input.value=random_password;
};


const update_indicator = () =>{
    //If the slider length value is <= 8 then pass weak. If the value is <=16 it is medium. Otherwise it is strong.
    password_indicator.id=length_slider.value<=8?'weak':length_slider.value<=16?'medium':'strong';

}

const update_slider=() =>{
    document.querySelector(".pass-length span").innerHTML=lengthSlider.value;
    generate_password();
    update_indicator();
}
update_slider();

const copy_password=() =>{
    navigator.clipboard.writeText(password_input.value);
    //change copy icon to tick
    copy_icon.innerText='check';
    copy_icon.style.color='blue';
    setTimeout(()=>{
        copy_icon.innerText='copy_all';
        copy_icon.style.color='#707070';

    },2000);
}

copy_icon.addEventListener('click',copy_password());
lengthSlider.addEventListener('input',update_slider());
generate_btn.addEventListener('click',generate_password());


