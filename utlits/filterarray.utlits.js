

const filterarray = (array,contenttofilter)=>{
    if(!array){
        return;
    }

    return array.filter(c=>c.toString()!==contenttofilter.toString());
}

module.exports = filterarray