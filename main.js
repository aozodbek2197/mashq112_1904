// Queue
class Queue {
    constructor(){ this.q=[]; }
    push(x){ this.q.push(x); }
    pop(){ return this.q.shift(); }
}
// Max heap oddiy
class PQ {
    constructor(){ this.a=[]; }
    push(x){ this.a.push(x); this.a.sort((a,b)=>b-a); }
    pop(){ return this.a.shift(); }
}
// BFS
function bfs(g, s) {
    let q=[s], vis=new Set([s]);

    while(q.length){
        let u=q.shift();
        console.log(u);
        for(let v of g[u])
            if(!vis.has(v)){
                vis.add(v);
                q.push(v);
            }
    }
}
