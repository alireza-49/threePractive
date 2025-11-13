attribute vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float time;

varying float y;

void main() {
    vec4 modelPosition = modelMatrix * vec4(position,1.0);
    float vary = sin(modelPosition.x * 5.0 + time * 1.5 ) + sin(modelPosition.z * 8.0 + time);
    modelPosition.y =  vary  / 10.0 ;
    y = modelPosition.y;
    vec4 viewPosition =   viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;
    gl_Position = projectionPosition;
}