// Test file 2 for Trail Marker extension
interface TestInterface {
    name: string;
    value: number;
}

class TestClass {
    private name: string;
    
    constructor(name: string) {
        this.name = name;
    }
    
    public getName(): string {
        return this.name;
    }
    
    // This is line 20
    public getValue(): number {
        return 42;
    }
}

// This is line 25
const instance = new TestClass("test2");
