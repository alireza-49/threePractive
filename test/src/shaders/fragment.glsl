precision mediump float;
varying float y;
void main() {
    gl_FragColor = vec4(0.0 , 0.0 , sin(y + 0.4) , 1.0);
}
 