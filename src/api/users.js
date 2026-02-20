const users = [{"id":1,"firstName":"Aldridge","lastname":"Ivakin","phone":"+63 549 821 5096","gender":"Male"},
{"id":2,"firstName":"Quinton","lastname":"Cawley","phone":"+351 246 974 6548","gender":"Agender"},
{"id":3,"firstName":"Caty","lastname":"Lenham","phone":"+86 129 820 7246","gender":"Bigender"},
{"id":4,"firstName":"Claiborne","lastname":"Titta","phone":"+86 190 959 3074","gender":"Male"},
{"id":5,"firstName":"Putnam","lastname":"McCourtie","phone":"+86 605 818 7272","gender":"Male"},
{"id":6,"firstName":"Amelia","lastname":"Iacobassi","phone":"+86 139 775 8551","gender":"Female"},
{"id":7,"firstName":"Barney","lastname":"Ferreri","phone":"+353 601 449 0816","gender":"Male"},
{"id":8,"firstName":"Oliver","lastname":"Minguet","phone":"+62 521 984 5249","gender":"Male"},
{"id":9,"firstName":"Anthe","lastname":"Willerton","phone":"+351 282 343 7953","gender":"Female"},
{"id":10,"firstName":"Myrlene","lastname":"Pevreal","phone":"+7 737 132 3852","gender":"Female"},
{"id":11,"firstName":"Mareah","lastname":"Jeffes","phone":"+86 983 505 1570","gender":"Female"},
{"id":12,"firstName":"Hazlett","lastname":"McNair","phone":"+970 150 685 4532","gender":"Male"},
{"id":13,"firstName":"Dolores","lastname":"Stoller","phone":"+234 493 965 6894","gender":"Female"},
{"id":14,"firstName":"Idelle","lastname":"Brute","phone":"+62 507 550 4954","gender":"Female"},
{"id":15,"firstName":"Sonia","lastname":"Antalffy","phone":"+62 734 833 5680","gender":"Female"},
{"id":16,"firstName":"Lynde","lastname":"Longson","phone":"+358 747 772 2430","gender":"Agender"},
{"id":17,"firstName":"Emmalynne","lastname":"Pearcehouse","phone":"+63 268 597 3632","gender":"Female"},
{"id":18,"firstName":"Laney","lastname":"Tonna","phone":"+351 473 586 7582","gender":"Female"},
{"id":19,"firstName":"Rolf","lastname":"Kieran","phone":"+86 683 500 7155","gender":"Genderqueer"},
{"id":20,"firstName":"Rubina","lastname":"Conws","phone":"+7 761 461 8095","gender":"Female"},
{"id":21,"firstName":"Lexi","lastname":"Guidini","phone":"+48 675 839 4435","gender":"Bigender"},
{"id":22,"firstName":"Shem","lastname":"Dunne","phone":"+51 402 366 0954","gender":"Male"},
{"id":23,"firstName":"Dolf","lastname":"Fillingham","phone":"+358 496 332 5491","gender":"Male"},
{"id":24,"firstName":"Kathy","lastname":"Heibl","phone":"+86 987 673 8916","gender":"Polygender"},
{"id":25,"firstName":"Blondelle","lastname":"Jellett","phone":"+1 339 726 9516","gender":"Female"},
{"id":26,"firstName":"Carolynn","lastname":"Reddecliffe","phone":"+1 516 474 5571","gender":"Female"},
{"id":27,"firstName":"Tyrone","lastname":"Rudham","phone":"+86 692 631 5937","gender":"Male"},
{"id":28,"firstName":"Clementius","lastname":"Frie","phone":"+254 865 851 6760","gender":"Male"},
{"id":29,"firstName":"Gorden","lastname":"Jeannenet","phone":"+86 809 345 4548","gender":"Male"},
{"id":30,"firstName":"Anna-maria","lastname":"Scone","phone":"+86 754 569 1771","gender":"Genderfluid"},
{"id":31,"firstName":"Martie","lastname":"Isaksen","phone":"+92 786 316 1107","gender":"Male"},
{"id":32,"firstName":"Joanna","lastname":"Ajean","phone":"+380 332 173 1608","gender":"Female"},
{"id":33,"firstName":"Meredith","lastname":"MacQueen","phone":"+27 685 918 1944","gender":"Female"},
{"id":34,"firstName":"Annie","lastname":"Heinritz","phone":"+51 913 835 5554","gender":"Female"},
{"id":35,"firstName":"Shauna","lastname":"Burnhill","phone":"+63 600 905 6854","gender":"Female"},
{"id":36,"firstName":"Eberhard","lastname":"Allon","phone":"+86 220 393 8847","gender":"Bigender"},
{"id":37,"firstName":"Nerte","lastname":"Mahon","phone":"+55 828 740 6549","gender":"Female"},
{"id":38,"firstName":"Kandy","lastname":"Lightowler","phone":"+52 327 365 9403","gender":"Female"},
{"id":39,"firstName":"Allister","lastname":"McMurraya","phone":"+357 246 401 7154","gender":"Male"},
{"id":40,"firstName":"Stacee","lastname":"Hurndall","phone":"+358 269 314 6346","gender":"Male"},
{"id":41,"firstName":"Guillaume","lastname":"Dailly","phone":"+62 987 342 3536","gender":"Male"},
{"id":42,"firstName":"Danyette","lastname":"Bassindale","phone":"+86 264 153 2437","gender":"Female"},
{"id":43,"firstName":"Adham","lastname":"Ondrus","phone":"+64 277 661 4996","gender":"Male"},
{"id":44,"firstName":"Vincent","lastname":"Coale","phone":"+60 945 949 1667","gender":"Male"},
{"id":45,"firstName":"Elston","lastname":"Philpault","phone":"+55 101 849 0604","gender":"Male"},
{"id":46,"firstName":"Claudelle","lastname":"Dankersley","phone":"+1 772 825 8743","gender":"Female"},
{"id":47,"firstName":"Della","lastname":"Gunthorp","phone":"+48 416 677 0608","gender":"Polygender"},
{"id":48,"firstName":"Ginnifer","lastname":"Secret","phone":"+212 238 776 5759","gender":"Female"},
{"id":49,"firstName":"Rocky","lastname":"Grayling","phone":"+84 843 984 6126","gender":"Male"},
{"id":50,"firstName":"Joelie","lastname":"Blaksland","phone":"+62 452 969 1169","gender":"Female"}]


export const getUsers = function(page , limit) {
    let array = [];
    for(let i=(page-1)*limit; i<(page*limit) && users[i]; i++){
        array.push(users[i]);
        }
    return array;
}
export const getLength = function() {
    return users.length;
}
