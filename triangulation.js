
/**
  In triangle test
**/

const PT = {
	
	POSITIVE: 0,
	NEGATIVE: 1,
	OUT_COLI: 2,
	INN_COLI: 3,
	PT_OVERL: 4
}

const TR = {
	
	INSIDE: 0,
	OUSIDE: 1,
	ONLINE: 2,
	ONPOIN: 3
}

function getVector(fr, to) {
	
	return {"x": to.x - fr.x, "y": to.y - fr.y};
}

function oneDCheck(a, b) {

    if (b < 0) {
        
        b = -b;
        a = -a;
    }

	if (a < 0 || a > b) {
	    return PT.OUT_COLI;
	}
	
	if (a == 0 || a == b) {	
		return PT.PT_OVERL;
	}
			
	return PT.INN_COLI;
}

function testPoint(sp1, sp2, pt) {
	
	var vec = getVector(sp1, sp2);
	var ptv = getVector(sp1, pt);
	
	var det = vec.x * ptv.y - vec.y * ptv.x;
	
	if (det > 0) {
		return PT.POSITIVE;	
	}
	
	if (det < 0) {
		return PT.NEGATIVE;	
	}
	
	if (Math.abs(vec.y) > Math.abs(vec.x)) {
		return oneDCheck(ptv.y, vec.y);	
	}
		
	return oneDCheck(ptv.x, vec.x)
}
/*
const PT = {
	
	POSITIVE: 0,
	NEGATIVE: 1,
	OUT_COLI: 2,
	INN_COLI: 3,
	PT_OVERL: 4
}*/

function triatest(sp1, sp2, sp3, pt) {

    var t1 = testPoint(sp1, sp2, pt);
    var t2 = testPoint(sp1, sp3, pt);

    var bin;
    
    if (t1 < t2) {
        bin = (t1 << 3) + t2;
    } else {
        bin = (t2 << 3) + t1;
    }

    switch (bin) {
        case 0b000000: // POSITIVE POSITIVE
        case 0b001001: // NEGATIVE NEGATIVE
        case 0b000010: // POSITIVE OUT_COLI
        case 0b001010: // NEGATIVE OUT_COLI
        case 0b010010: // OUT_COLI OUT_COLI
            return TR.OUSIDE;
        case 0b000001: // POSITIVE NEGATIVE
            break;
        case 0b000011: // POSITIVE INN_COLI
        case 0b001011: // NEGATIVE INN_COLI
        case 0b010011: // OUT_COLI INN_COLI
        case 0b011011: // INN_COLI INN_COLI
            return TR.ONLINE;
        case 0b000100: // POSITIVE PT_OVERL
        case 0b001100: // NEGATIVE PT_OVERL
        case 0b010100: // OUT_COLI PT_OVERL
        case 0b011100: // INN_COLI PT_OVERL
        case 0b100100: // PT_OVERL PT_OVERL
            return TR.ONPOIN;
    }

    var t3 = testPoint(sp2, sp3, pt);

    if (t1 < t3) {
        bin = (t1 << 3) + t3;
    } else {
        bin = (t3 << 3) + t1;
    }

    switch (bin) {
        case 0b000000: // POSITIVE POSITIVE
        case 0b001001: // NEGATIVE NEGATIVE
            return TR.INSIDE;
        case 0b000011: // POSITIVE INN_COLI
        case 0b001011: // NEGATIVE INN_COLI
        case 0b010011: // OUT_COLI INN_COLI
        case 0b011011: // INN_COLI INN_COLI
            return TR.ONLINE;
        default:
            return TR.OUSIDE;
    }
}

function oneDCheck2(a, b) {

    if (b < 0) {
        
        b = -b;
        a = -a;
    }

	if (a < 0) {
	    return PT.OUT_COLI;
	}
			
	return PT.INN_COLI;
}

function testPoint2(sp1, sp2, pt) {
	
	var vec = getVector(sp1, sp2);
	var ptv = getVector(sp1, pt);
	
	var det = vec.x * ptv.y - vec.y * ptv.x;

	
	if (det > 0) {
		return PT.POSITIVE;	
	}
	
	if (det < 0) {
		return PT.NEGATIVE;	
	}
	
	if (Math.abs(vec.y) > Math.abs(vec.x)) {
		return oneDCheck2(ptv.y, vec.y);	
	}
		
	return oneDCheck2(ptv.x, vec.x)
}

function ingletest(hp, sp1, sp2, pt) {

    var t1 = testPoint2(hp, sp1, pt);
    var t2 = testPoint2(hp, sp2, pt);

    var bin;
    
    if (t1 < t2) {
        bin = (t1 << 3) + t2;
    } else {
        bin = (t2 << 3) + t1;
    }

    switch (bin) {
        case 0b000000: // POSITIVE POSITIVE
        case 0b001001: // NEGATIVE NEGATIVE
        case 0b000010: // POSITIVE OUT_COLI
        case 0b001010: // NEGATIVE OUT_COLI
        case 0b010010: // OUT_COLI OUT_COLI
            return TR.OUSIDE;
    }

    return TR.INSIDE;
}


function whoOwnsPoint(p, tr1, tr2, tr3) {

    if (triatest(tr1[0], tr1[1], tr1[2], p) != TR.OUSIDE) {
        return 0;
    }

    if (triatest(tr2[0], tr2[1], tr2[2], p) != TR.OUSIDE) {
        return 1;
    }

    if (triatest(tr3[0], tr3[1], tr3[2], p) != TR.OUSIDE) {
        return 2;
    }

    throw new Error("Point is outside the provided triangles");
}

/**
  In circle test
**/

function transform(a, b) {

	var bmax = b.x - a.x;
	var bmay = b.y - a.y;

	return [
		bmax,
		bmay,
		bmax*(b.x + a.x)+bmay*(b.y + a.y)
	];
}

function classifyPoint(p, c) {
	
	var A = transform(c[0], p);
	var B = transform(c[0], c[1]);
	var C = transform(c[0], c[2]);
	
	var d01 = B[0]*C[1]-C[0]*B[1];
	var d02 = B[0]*C[2]-C[0]*B[2];
	var d12 = B[1]*C[2]-C[1]*B[2];
	
	var d = A[0]*d12 - A[1]*d02 + A[2]*d01;
	
	var id = 0;
	
	if (d < 0) {
		if (d01 > 0) {
			id = 1;
		} else {
			id = -1;
		}
	} else if (d > 0) {
		if (d01 > 0) {
			id = -1;
		} else {
			id = 1;
		}
	}
	/*
	var des;
	var color;
	
	switch (id) {
		case -1:
			color = colors[0];
			des = "Exterior point";
		break;
		case 0:
			color = colors[1];
			des = "Boundary point";
		break;
		case 1:
			color = colors[2];
			des = "Interior point";
		break;
	}*/
	
	return id;
}

/**
 TODO Replace this by your own, correct, triangulation function
 Triangles should be return as arrays of array of indexes
 e.g., [[1,2,3],[2,3,4]] encodes two triangles, where the indices are relative to the array points
**/

class DB {

    constructor() {

        this.data = [];
        this.free = [];
    }

    getid() {

        let id = this.data.length;

        if (this.free.length > 0) {
            id = this.free.pop();
        } else this.data.push(null);

        return id;
    }

    register(id, elm) {
        
        this.data[id] = elm;
    }

    freeid(id) {
    
        this.free.push(id);
    }
}

/**

**/


class DCEL {

    make_edge(hv0, hv1) {

        let eid0 = this.e.getid();
        let eid1 = this.e.getid();

        this.e.register(eid0, {
            'hv': hv0,
            'ee': eid1,
            'fi': null,
            'cl': eid0,
            'cc': eid0
        });

        this.e.register(eid1, {
            'hv': hv1,
            'ee': eid0,
            'fi': null,
            'cl': eid1,
            'cc': eid1
        });

        return [eid0, eid1];
    }
    
    // Inserts edge 1 counter-clockwise of edge 0
    connect(eid0, eid1) {

        let ecc0 = this.e.data[eid0].cc;

        this.e.data[eid1].cl = eid0;
        this.e.data[eid1].cc = ecc0;
        this.e.data[ecc0].cl = eid1;
        this.e.data[eid0].cc = eid1;
    }

    add_face(eids) {

        let fid = this.f.getid();

        for (let e_id of eids)
            this.e.data[e_id].fi = fid;

        this.f.register(fid, eids);

        //console.log(this.f.data[fid]);

        if (this.nav.dx != null)
            return;

        let test = triatest(
            this.v[this.e.data[eids[0]].hv],
            this.v[this.e.data[eids[1]].hv],
            this.v[this.e.data[eids[2]].hv],
            this.nav
        );

        if (test != TR.OUSIDE)
            this.nav.dx = fid;
    }

    static getVector(fr, to) {
	
	    return {"x": to.x - fr.x, "y": to.y - fr.y};
    }

    test_edge(eid, pt) {

        let ed0 = this.e.data[eid];
        let ed1 = this.e.data[ed0.ee];

        let p0  = this.v[ed0.hv];
        let p1  = this.v[ed1.hv];

        return testPoint(p0, p1, pt);
    }

    /**
        const PT = {
	        
	        POSITIVE: 0,
	        NEGATIVE: 1,
	        OUT_COLI: 2,
	        INN_COLI: 3,
	        PT_OVERL: 4
        }
    **/

    test_inters(p0, p1, eid) {

        let ed0 = this.e.data[eid];
        let ed1 = this.e.data[ed0.ee];

        let p2  = this.v[ed0.hv];
        let p3  = this.v[ed1.hv];

        let t0  = testPoint(p0, p1, p2);

        if (t0 != PT.POSITIVE && t0 != PT.NEGATIVE)
            return false;

        let t1  = testPoint(p0, p1, p3);

        if (t1 != PT.POSITIVE && t1 != PT.NEGATIVE)
            return false;

        if (t0 == t1)
            return false;

        let t2  = testPoint(p2, p3, p0);

        if (t2 != PT.POSITIVE && t2 != PT.NEGATIVE)
            return false;

        let t3  = testPoint(p2, p3, p1);

        if (t3 != PT.POSITIVE && t3 != PT.NEGATIVE)
            return false;

        return t2 != t3;
    }

    triangle_test(e0, e1, pt) {

        let ed0 = this.e.data[e0];
        let ed1 = this.e.data[e1];

        let ee0 = this.e.data[ed0.ee];
        let ee1 = this.e.data[ed1.ee];

        let p0  = this.v[ee0.hv];
        let p1  = this.v[ee1.hv];

        let hv  = this.v[ed0.hv];

        return triatest(hv, p0, p1, pt); 
    }

    ingletest_edge(e0, e1, pt) {

        let ed0 = this.e.data[e0];
        let ed1 = this.e.data[e1];

        let ee0 = this.e.data[ed0.ee];
        let ee1 = this.e.data[ed1.ee];

        let p0  = this.v[ee0.hv];
        let p1  = this.v[ee1.hv];

        let hv  = this.v[ed0.hv];

        return ingletest(hv, p0, p1, pt);
    }

    /**
        const PT = {
	        
	        POSITIVE: 0,
	        NEGATIVE: 1,
	        OUT_COLI: 2,
	        INN_COLI: 3,
	        PT_OVERL: 4
        }
    **/

    next_face(e0, e1, fr, to) {

        let p0 = this.v[this.e.data[e0].hv];
        let p1 = this.v[this.e.data[e1].hv];

        //console.log([fr, to, p0]);
        let tp0 = testPoint(fr, to, p0);

        //console.log(tp0);

        if (tp0 == PT.INN_COLI) {
            
            let tmp = e0;

            while (true) {
                
                let cc = this.e.data[tmp].cc;
                let te = this.ingletest_edge(tmp, cc, to);

                if (te == TR.INSIDE)
                    return tmp;

                tmp = cc;
            }
        }

        let tp1 = testPoint(fr, to, p1);

        if (tp1 == PT.INN_COLI) {
            
            let tmp = e1;

            while (true) {
                
                let cc = this.e.data[tmp].cc;
                let te = ingletest_edge(tmp, cc, to);

                if (te == TR.INSIDE)
                    return tmp;

                tmp = cc;
            }
        }

        if (this.test_inters(fr, to, e0))
            return this.e.data[e0].ee;

        if (this.test_inters(fr, to, e1))
            return this.e.data[e1].ee;

        return e0;
    }

    find_tr(pt) {

        //return 0;
        
        let fi = this.nav.dx;

        let ei = this.f.data[fi][0];
        
        //console.log(pt);
        //console.log(ei);

        let i = 0;

        while (true) {

            let e0 = this.e.data[ei].ee;
            e0 = this.e.data[e0].cl;

            let e1 = this.e.data[e0].ee;
            e1 = this.e.data[e1].cl;

            if (this.triangle_test(e0, e1, pt) != TR.OUSIDE)
                return fi;
            
            ei = this.next_face(e0, e1, this.nav, pt);
            //console.log(ei);

            fi = this.e.data[ei].fi;
        }
    }

    register_face(eid) {
        
        let face = [];

        let tmp = eid;

        do {
            //console.log(tmp);
            tmp = this.e.data[tmp].ee;
            tmp = this.e.data[tmp].cl;
            face.push(tmp);
        } while (tmp != eid);

        this.add_face(face);
    }

    divide(fi, pi) {

        let e0 = this.f.data[fi][0];
        let e1 = this.f.data[fi][1];
        let e2 = this.f.data[fi][2];
        let p0 = this.e.data[e0].hv;
        let p1 = this.e.data[e1].hv;
        let p2 = this.e.data[e2].hv;

        if (this.nav.dx == fi)
            this.nav.dx = null;

        this.f.freeid(fi);

        let [e0p0i, e1p0i] = this.make_edge(p0, pi);
        let [e0p1i, e1p1i] = this.make_edge(p1, pi);
        let [e0p2i, e1p2i] = this.make_edge(p2, pi);

        this.connect(e1p0i, e1p1i);
        this.connect(e1p1i, e1p2i);

        this.connect(e0, e0p0i);
        this.connect(e1, e0p1i);
        this.connect(e2, e0p2i);

        this.register_face(e0);
        this.register_face(e1);
        this.register_face(e2);

        return [e1p0i, e1p1i, e1p2i];
    }

    remove_edge(eid) {
        
        let ed = this.e.data[eid];
        let ee = this.e.data[ed.ee];

        let edcl = this.e.data[ed.cl];
        let edcc = this.e.data[ed.cc];

        let eecl = this.e.data[ee.cl];
        let eecc = this.e.data[ee.cc];

        edcl.cc = ed.cc;
        edcc.cl = ed.cl;

        eecl.cc = ee.cc;
        eecc.cl = ee.cl;

        if (ed.fi != null)
          this.f.freeid(ed.fi);

        if (ee.fi != null)
          this.f.freeid(ee.fi);
        
        if (this.nav.dx == ed.fi)
            this.nav.dx = null;

        if (this.nav.dx == ee.fi)
            this.nav.dx = null;

        this.e.freeid(eid);
        this.e.freeid(ed.ee);        
    }

    correct(eid) {
        
        let ed   = this.e.data[eid];
        let edcc = this.e.data[ed.cc];
        let edee = this.e.data[ed.ee];
        let eecl = this.e.data[edee.cl];
        let op   = this.e.data[eecl.cl];
        op       = this.e.data[op.ee];
        let opi  = op.cl;
        op       = this.e.data[opi];

        let p0 = this.v[ed.hv];
        let p1 = this.v[edee.hv];
        let p2 = this.v[this.e.data[edcc.ee].hv];
        let pi = this.v[op.hv]

        if (classifyPoint(pi, [p0, p1, p2]) != 1)
            return [];

        this.remove_edge(edee.cl);

        let [e0, e1] = this.make_edge(ed.hv, op.hv);

        this.connect(eid, e0);
        this.connect(opi, e1);

        this.register_face(e0);
        this.register_face(e1);

        return [eid, e0];
    }

    add_pt(pi) {

        let pt = this.v[pi];
        
        let fi = this.find_tr(pt);

        let jobs = this.divide(fi, pi);

        while (jobs.length > 0) {
            
            let job = jobs.pop();
            
            jobs = [...jobs, ...this.correct(job)];
        }

        //console.log("dx:" + this.nav.dx);
    }

    constructor(points, nav) {

        this.nav = nav;

        this.v = points;

        /**
            Home vertex id
            Endpoint edge id
            Face id
            Next edge id clockwise
            Prev edge id conter-clockwise
        **/

        this.e = new DB();

        /**
            Edges[3]
        **/
 
        this.f = new DB();

        let n = points.length;

        let [e0p01, e1p01] = this.make_edge(n-3, n-2);
        let [e0p12, e1p12] = this.make_edge(n-2, n-1);
        let [e0p20, e1p20] = this.make_edge(n-1, n-3);

        this.connect(e1p01, e0p12);
        this.connect(e1p12, e0p20);
        this.connect(e1p20, e0p01);

        this.register_face(e0p01);
    }

    prune(bound) {
        
        for (let vix = 0; vix < bound.length; ++vix) {

            let vec = bound[vix];

            let i = vec.length - 1;

            let ed = null;

            for (let e of this.e.data)
                if (e.hv == vec[i]) {
                    ed = e;
                    break;
                }

            if (vec.length < 2) {

                let e = ed;

                while (e.ee != ed.ee) {

                    this.remove_edge(e.ee);
                    e = this.e.data[e.cl];
                }

                continue;
            }

            i = i-1;

            while (this.e.data[ed.ee].hv != vec[0])
                ed = this.e.data[ed.cl];

            while (true) {
                
                ed = this.e.data[ed.cl];

                if (this.e.data[ed.ee].hv == vec[i])
                    break;

                this.remove_edge(ed.ee);
            }

            ed = this.e.data[ed.ee];
            i = i-1;

            for (;i >= 0; --i) {

                while (true) {
                
                    ed = this.e.data[ed.cl];

                    if (this.e.data[ed.ee].hv == vec[i])
                        break;

                    this.remove_edge(ed.ee);
                }

                ed = this.e.data[ed.ee];
            }
        }
    }

    output() {

        var ret = [];

        for (let fi of this.f.free)
            this.f.data[fi] = null;
        
        for (let f of this.f.data) {
        
            if (f != null)
                ret.push([
                    this.e.data[f[0]].hv,
                    this.e.data[f[1]].hv,
                    this.e.data[f[2]].hv
                ]);
        }
/*
        for (let f of ret) {
            
            console.log([
                this.v[f[0]],
                this.v[f[1]],
                this.v[f[2]]
            ]);
        }*/

        //console.log(this.e);
        
        return ret;
    }
}

var dc;

function computeTriangulation(points) {

	//var newPoints = points.sort(function(a,b) { if ((a.x) < (b.x)) return -1; else return 1;})    

    var nav  = genframe(points);

    dc   = new DCEL(points, nav);
    
    var fpt = Array.from({length: points.length-3}, (_, idx) => idx);

    let i = 0;

    while (fpt.length > 0) {

        //let pt = getrandom(fpt);
        let pt = fpt.pop();

        dc.add_pt(pt);

        ++i;
    }

	return dc.output();
}

function prune(vec, points) {

    dc.prune(vec);

    points.pop();
    points.pop();
    points.pop();

    return dc.output();
}

function getrandom(index) {

    let i = Math.floor(Math.random() * (index.length));
    let r = index[i];

    index[i] = index[index.lenght-1];
    index.pop();

    return r;
}

function genframe(points) {

    var minx =  Number.MAX_VALUE;
    var miny =  Number.MAX_VALUE;
    var maxx = -Number.MAX_VALUE;
    var maxy = -Number.MAX_VALUE;

    var xacc = 0;
    var yacc = 0;

    for (let {x, y} of points) {
        
        minx = Math.min(minx, x);
        miny = Math.min(miny, y);
        maxx = Math.max(maxx, x);
        maxy = Math.max(maxy, y);

        xacc += x;
        yacc += y;
    }

    xacc /= points.length;
    yacc /= points.length;

    var A = {'x': (minx + maxx)/2, 'y': maxy + (maxy - miny), 'z': 0};
    var B = {'x': minx - (maxx - minx), 'y': miny - (maxy - miny), 'z': 0};
    var C = {'x': maxx + (maxx - minx), 'y': miny - (maxy - miny), 'z': 0};

    points.push(A, B, C);

    return {'x': xacc, 'y': yacc, 'dx': 0};
}

















