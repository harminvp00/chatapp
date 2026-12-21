
export class contextNotFound extends Error{
    constructor(message = "context must be used inside in the Auth Provider!"){
        super(message);
        this.name = "CONTEXT_NOT_FOUND";
    }
}